from pathlib import Path
from io import BytesIO
import tempfile
import joblib

from fastapi import FastAPI, UploadFile, File, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    KeepTogether, HRFlowable
)
from xml.sax.saxutils import escape

from backend.job_matcher import recommend_jobs
from backend.resume_parser import (
    extract_resume_text,
    clean_resume_text,
    extract_skills,
)

# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "backend" / "models"

MODEL_PATH = MODEL_DIR / "resume_classifier.pkl"
VECTORIZER_PATH = MODEL_DIR / "tfidf_vectorizer.pkl"

app = FastAPI(
    title="CareerLens AI",
    description="AI-Powered Resume Analysis and Job Recommendation System",
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load existing trained ML assets
model = None
vectorizer = None

try:
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
    print("CareerLens AI: ML model and vectorizer loaded successfully.")
except Exception as error:
    print("ML assets could not be loaded:", error)


@app.get("/")
def home():
    return {
        "message": "Welcome to CareerLens AI",
        "status": "Backend is running successfully",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "project": "CareerLens AI",
        "ml_model_loaded": model is not None,
        "vectorizer_loaded": vectorizer is not None,
    }


@app.post("/api/analyze-resume")
async def analyze_resume(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided.")

    extension = Path(file.filename).suffix.lower()
    if extension not in [".pdf", ".docx"]:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported.",
        )

    if model is None or vectorizer is None:
        raise HTTPException(
            status_code=503,
            detail="ML model is not loaded. Check model files.",
        )

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="File size must not exceed 5 MB.",
        )

    try:
        # Save uploaded file temporarily
        with tempfile.NamedTemporaryFile(suffix=extension, delete=False) as temp_file:
            temp_file.write(content)
            temp_path = Path(temp_file.name)

        try:
            extracted_text = extract_resume_text(temp_path)
            cleaned_text = clean_resume_text(extracted_text)
        finally:
            temp_path.unlink(missing_ok=True)

        if not cleaned_text.strip():
            raise HTTPException(
                status_code=422,
                detail="No readable text found in the resume.",
            )

        skills_by_category = extract_skills(cleaned_text)
        all_skills = sorted({
            skill
            for category_skills in skills_by_category.values()
            for skill in category_skills
        })

        resume_vector = vectorizer.transform([cleaned_text])
        probabilities = model.predict_proba(resume_vector)[0]
        categories = model.classes_

        ranked_predictions = sorted(
            zip(categories, probabilities),
            key=lambda item: item[1],
            reverse=True,
        )

        top_predictions = [
            {
                "category": str(category),
                "confidence": round(float(probability) * 100, 2),
            }
            for category, probability in ranked_predictions[:3]
        ]

        job_recommendations = recommend_jobs(cleaned_text, top_n=5)

        return {
            "status": "success",
            "filename": file.filename,
            "message": "Resume analyzed successfully.",
            "skills_by_category": skills_by_category,
            "extracted_skills": all_skills,
            "total_skills": len(all_skills),
            "top_predictions": top_predictions,
            "job_recommendations": job_recommendations,
        }

    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Resume analysis failed: {str(error)}",
        )


@app.post("/api/generate-report")
def generate_report(analysis: dict = Body(...)):
    """Create a downloadable PDF from the completed resume-analysis result."""
    if analysis.get("status") != "success":
        raise HTTPException(
            status_code=400,
            detail="A successful resume analysis is required to generate a report.",
        )

    buffer = BytesIO()
    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=18 * mm,
        leftMargin=18 * mm,
        topMargin=17 * mm,
        bottomMargin=17 * mm,
        title="CareerLens AI Resume Analysis Report",
        author="CareerLens AI",
    )

    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(
        name="ReportTitle",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=21,
        leading=26,
        textColor=colors.HexColor("#30245c"),
        alignment=TA_CENTER,
        spaceAfter=5,
    ))
    styles.add(ParagraphStyle(
        name="SectionHeading",
        parent=styles["Heading2"],
        fontSize=13,
        leading=17,
        textColor=colors.HexColor("#49368a"),
        spaceBefore=12,
        spaceAfter=7,
    ))
    styles.add(ParagraphStyle(
        name="SmallBody",
        parent=styles["BodyText"],
        fontSize=8.5,
        leading=12,
    ))
    styles.add(ParagraphStyle(
        name="Muted",
        parent=styles["BodyText"],
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#667085"),
    ))

    story = [
        Paragraph("CareerLens AI", styles["ReportTitle"]),
        Paragraph("Resume Analysis Report", styles["Heading3"]),
        Spacer(1, 5),
        HRFlowable(width="100%", thickness=1, color=colors.HexColor("#d9d2ef")),
        Spacer(1, 10),
    ]

    filename = escape(str(analysis.get("filename") or "Uploaded resume"))
    story.append(Paragraph(f"<b>Resume:</b> {filename}", styles["BodyText"]))
    story.append(Paragraph(
        "<b>Analysis status:</b> Completed successfully",
        styles["BodyText"],
    ))
    story.append(Spacer(1, 8))

    story.append(Paragraph("Analysis Summary", styles["SectionHeading"]))
    summary_data = [
        ["Skills identified", str(analysis.get("total_skills", 0))],
        ["Job matches", str(len(analysis.get("job_recommendations") or []))],
        ["Predicted categories", str(len(analysis.get("top_predictions") or []))],
    ]
    summary_table = Table(summary_data, colWidths=[75 * mm, 75 * mm])
    summary_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#f4f1fb")),
        ("TEXTCOLOR", (0, 0), (-1, -1), colors.HexColor("#30245c")),
        ("FONTNAME", (0, 0), (-1, -1), "Helvetica"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#ded8ed")),
        ("PADDING", (0, 0), (-1, -1), 8),
    ]))
    story.append(summary_table)

    story.append(Paragraph("Identified Skills", styles["SectionHeading"]))
    skills_by_category = analysis.get("skills_by_category") or {}
    if skills_by_category:
        for category, skills in skills_by_category.items():
            skill_text = ", ".join(str(skill) for skill in (skills or [])) or "None"
            story.append(Paragraph(
                f"<b>{escape(str(category))}:</b> {escape(skill_text)}",
                styles["SmallBody"],
            ))
            story.append(Spacer(1, 4))
    else:
        story.append(Paragraph("No categorized skills were returned.", styles["SmallBody"]))

    story.append(Paragraph("Top Predicted Job Categories", styles["SectionHeading"]))
    predictions = analysis.get("top_predictions") or []
    if predictions:
        prediction_rows = [["Category", "Model confidence"]]
        for item in predictions:
            category = escape(str(item.get("category", "—")))
            confidence = item.get("confidence", 0)
            prediction_rows.append([category, f"{confidence}%"])
        prediction_table = Table(prediction_rows, colWidths=[105 * mm, 45 * mm], repeatRows=1)
        prediction_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#eae5f6")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#30245c")),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
            ("FONTSIZE", (0, 0), (-1, -1), 8.5),
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#ded8ed")),
            ("PADDING", (0, 0), (-1, -1), 7),
        ]))
        story.append(prediction_table)
    else:
        story.append(Paragraph("No category predictions available.", styles["SmallBody"]))

    story.append(Paragraph("Recommended Job Matches", styles["SectionHeading"]))
    jobs = analysis.get("job_recommendations") or []
    if jobs:
        for index, job in enumerate(jobs, start=1):
            title = escape(str(job.get("job_title", "Untitled role")))
            company = escape(str(job.get("company", "Company not specified")))
            location = escape(str(job.get("location", "Location not specified")))
            compatibility = job.get("compatibility_score", 0)
            skill_coverage = job.get("skill_coverage", 0)
            text_similarity = job.get("text_similarity", 0)
            matched = ", ".join(str(x) for x in (job.get("matching_skills") or [])) or "None listed"
            missing = ", ".join(str(x) for x in (job.get("missing_skills") or [])) or "None listed"

            block = [
                Paragraph(f"{index}. {title}", styles["Heading4"]),
                Paragraph(f"<b>Company:</b> {company} &nbsp;&nbsp; <b>Location:</b> {location}", styles["SmallBody"]),
                Paragraph(
                    f"<b>Compatibility estimate:</b> {compatibility}%"
                    f" &nbsp; <b>Skill coverage:</b> {skill_coverage}%"
                    f" &nbsp; <b>Text similarity:</b> {text_similarity}%",
                    styles["SmallBody"],
                ),
                Paragraph(f"<b>Matched skills:</b> {escape(matched)}", styles["SmallBody"]),
                Paragraph(f"<b>Skills to improve:</b> {escape(missing)}", styles["SmallBody"]),
            ]

            learning = job.get("learning_recommendations") or []
            if learning:
                learning_text = "; ".join(
                    f"{item.get('skill', '')}: {item.get('recommendation', '')}"
                    for item in learning
                )
                block.append(Paragraph(
                    f"<b>Learning recommendations:</b> {escape(learning_text)}",
                    styles["SmallBody"],
                ))

            block.append(Spacer(1, 8))
            story.append(KeepTogether(block))
    else:
        story.append(Paragraph("No job recommendations were returned.", styles["SmallBody"]))

    story.extend([
        Spacer(1, 10),
        HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#d9d2ef")),
        Spacer(1, 6),
        Paragraph(
            "Note: Predicted categories are model estimates. Job compatibility scores "
            "are indicative ranking scores based on the project's prepared job dataset; "
            "they do not represent a hiring probability or guarantee employment. "
            "The recommendations are not verified live vacancies.",
            styles["Muted"],
        ),
        Paragraph("Generated by CareerLens AI", styles["Muted"]),
    ])

    try:
        document.build(story)
        buffer.seek(0)
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"PDF report generation failed: {str(error)}",
        )

    return StreamingResponse(
        buffer,
        media_type="application/pdf",
        headers={
            "Content-Disposition": 'attachment; filename="CareerLens_Analysis_Report.pdf"'
        },
    )

