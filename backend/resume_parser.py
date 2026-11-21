
import pymupdf  # PyMuPDF
import re
import json
from docx import Document
from pathlib import Path


def extract_text_from_pdf(file_path):
    """Extract text from a PDF resume."""
    text = ""

    pdf = pymupdf.open(file_path)

    for page in pdf:
        text += page.get_text() + "\n"

    pdf.close()

    return text


def extract_text_from_docx(file_path):
    """Extract text from a DOCX resume."""
    document = Document(file_path)

    paragraphs = []

    for paragraph in document.paragraphs:
        if paragraph.text.strip():
            paragraphs.append(paragraph.text)

    # Also extract text from tables
    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                if cell.text.strip():
                    paragraphs.append(cell.text)

    return "\n".join(paragraphs)


def extract_resume_text(file_path):
    """Choose the extraction method based on file extension."""
    file_path = Path(file_path)

    extension = file_path.suffix.lower()

    if extension == ".pdf":
        return extract_text_from_pdf(file_path)

    elif extension == ".docx":
        return extract_text_from_docx(file_path)

    else:
        raise ValueError("Unsupported file format. Upload PDF or DOCX.")

def clean_resume_text(text):
    """Clean extracted resume text for NLP processing."""

    # Replace multiple spaces and tabs with a single space
    text = re.sub(r"[ \t]+", " ", text)

    # Remove excessive blank lines
    text = re.sub(r"\n+", "\n", text)

    # Remove leading and trailing whitespace
    text = text.strip()

    return text


def extract_skills(text):
    """Extract skills from resume text using the skills dictionary."""

    dictionary_path = (
        Path(__file__).parent.parent
        / "data"
        / "processed"
        / "skills_dictionary.json"
    )

    with open(dictionary_path, "r", encoding="utf-8") as file:
        skills_dictionary = json.load(file)

    text_lower = text.lower()
    extracted_skills = {}

    for category, skills in skills_dictionary.items():
        matched_skills = []

        for skill in skills:
            skill_name = skill["name"]
            aliases = [skill_name] + skill.get("aliases", [])

            for alias in aliases:
                pattern = r"(?<!\w)" + re.escape(alias.lower()) + r"(?!\w)"

                ambiguous_short_aliases = {"c", "r", "ai", "go", "cv", "dl", "ml"}

                if alias.lower().strip() in ambiguous_short_aliases:
                    continue
                
                if re.search(pattern, text_lower):
                    matched_skills.append(skill_name)
                    break

        if matched_skills:
            extracted_skills[category] = sorted(set(matched_skills))

    return extracted_skills


if __name__ == "__main__":
    print("CareerLens AI Resume Parser loaded successfully.")
