import { useRef, useState } from "react";

import type React from "react";

import {

    UploadCloud,

    FileText,

    FileCheck2,

    X,

    Sparkles,

    ShieldCheck,

    AlertCircle,

    LoaderCircle,

    CheckCircle2,

    MapPin,

    BriefcaseBusiness,

    Target,

    BookOpen,

    RefreshCw,
    Download,

} from "lucide-react";

interface JobRecommendation {

    job_title: string;

    company: string;

    location: string;

    compatibility_score: number;

    text_similarity: number;

    skill_coverage: number;

    matching_skills: string[];

    missing_skills: string[];

    learning_recommendations: {

        skill: string;

        recommendation: string;

    }[];

}

interface AnalysisResult {

    status: string;

    filename: string;

    message: string;

    total_skills: number;

    extracted_skills: string[];

    skills_by_category: Record<string, string[]>;

    top_predictions: {

        category: string;

        confidence: number;

    }[];

    job_recommendations: JobRecommendation[];

}

const API_URL = "http://127.0.0.1:8000";

function ResumeAnalyzer() {

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [error, setError] = useState("");

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isDownloadingReport, setIsDownloadingReport] = useState(false);

    const [result, setResult] = useState<AnalysisResult | null>(null);

    const validateFile = (file: File): boolean => {

        const extension = file.name.split(".").pop()?.toLowerCase();

        if (!["pdf", "docx"].includes(extension || "")) {

            setError("Please select a valid PDF or DOCX resume.");

            return false;

        }

        if (file.size > 5 * 1024 * 1024) {

            setError("File size must be less than 5 MB.");

            return false;

        }

        return true;

    };

    const handleFileChange = (

        event: React.ChangeEvent<HTMLInputElement>

    ) => {

        const file = event.target.files?.[0];

        setError("");

        setResult(null);

        if (!file) return;

        if (!validateFile(file)) {

            setSelectedFile(null);

            event.target.value = "";

            return;

        }

        setSelectedFile(file);

    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {

        event.preventDefault();

        const file = event.dataTransfer.files[0];

        if (!file) return;

        setError("");

        setResult(null);

        if (!validateFile(file)) {

            setSelectedFile(null);

            return;

        }

        setSelectedFile(file);

        if (fileInputRef.current) {

            const transfer = new DataTransfer();

            transfer.items.add(file);

            fileInputRef.current.files = transfer.files;

        }

    };

    const removeFile = () => {

        setSelectedFile(null);

        setError("");

        setResult(null);

        if (fileInputRef.current) {

            fileInputRef.current.value = "";

        }

    };

    const handleAnalyze = async () => {

        if (!selectedFile) {

            setError("Please upload your resume first.");

            return;

        }

        setError("");

        setResult(null);

        localStorage.removeItem("careerLensAnalysisResult");

        setIsAnalyzing(true);

        try {

            const formData = new FormData();

            formData.append("file", selectedFile);

            const response = await fetch(

                `${API_URL}/api/analyze-resume`,

                {

                    method: "POST",

                    body: formData,

                }

            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(

                    data.detail || "Resume analysis failed."

                );

            }

            setResult(data as AnalysisResult);

            localStorage.setItem(

                "careerLensAnalysisResult",

                JSON.stringify(data)

            );

        } catch (err) {

            setError(

                err instanceof Error

                    ? err.message

                    : "Unable to connect to the backend."

            );

        } finally {

            setIsAnalyzing(false);

        }

    };

    const handleDownloadReport = async () => {
        if (!result) return;

        setError("");
        setIsDownloadingReport(true);

        try {
            const response = await fetch(`${API_URL}/api/generate-report`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(result),
            });

            if (!response.ok) {
                let message = "Unable to generate the PDF report.";
                try {
                    const data = await response.json();
                    message = data.detail || message;
                } catch {
                    // Keep the default message if the response is not JSON.
                }
                throw new Error(message);
            }

            const pdfBlob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(pdfBlob);
            const link = document.createElement("a");
            link.href = downloadUrl;
            link.download = `CareerLens_Report_${new Date().toISOString().slice(0, 10)}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(downloadUrl);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to download the PDF report."
            );
        } finally {
            setIsDownloadingReport(false);
        }
    };

    const formatScore = (score: number) =>

        Number(score || 0).toFixed(2);

    return (

        <div className="dashboard resume-analyzer-page">

            {/* Page heading */}

            <section className="welcome-section">

                <div>

                    <div className="welcome-tag">

                        <Sparkles size={14} />

                        AI RESUME INTELLIGENCE

                    </div>

                    <h1>Resume Analyzer</h1>

                    <p>

                        Upload your resume to extract skills, understand

                        your profile and discover career opportunities.

                    </p>

                </div>

                <div className="date-label">

                    RESUME ANALYSIS

                </div>

            </section>

            {/* Upload section */}

            <div className="analyzer-layout">

                <section className="panel analyzer-upload-panel">

                    <div className="panel-heading">

                        <div>

                            <h2>Upload your resume</h2>

                            <p>Supported formats: PDF and DOCX</p>

                        </div>

                        <span className="panel-icon">

                            <UploadCloud size={20} />

                        </span>

                    </div>

                    <div

                        className="analyzer-dropzone"

                        onDragOver={(event) => event.preventDefault()}

                        onDrop={handleDrop}

                    >

                        <div className="upload-icon">

                            <UploadCloud size={32} />

                        </div>

                        <h3>Drop your resume here</h3>

                        <p>

                            Choose a PDF or DOCX file from your computer.

                        </p>

                        <button

                            className="primary-button"

                            type="button"

                            onClick={() => fileInputRef.current?.click()}

                        >

                            <FileText size={17} />

                            Browse files

                        </button>

                        <input

                            ref={fileInputRef}

                            type="file"

                            accept=".pdf,.docx"

                            onChange={handleFileChange}

                            hidden

                        />

                        <span className="file-hint">

                            PDF or DOCX · Maximum file size 5 MB

                        </span>

                    </div>

                    {error && (

                        <div className="analyzer-message">

                            <AlertCircle size={17} />

                            <span>{error}</span>

                        </div>

                    )}

                    {selectedFile && (

                        <div className="selected-file">

                            <div className="selected-file-icon">

                                <FileCheck2 size={22} />

                            </div>

                            <div className="selected-file-info">

                                <strong>{selectedFile.name}</strong>

                                <span>

                                    {(selectedFile.size / 1024).toFixed(1)}

                                    {" KB · Ready"}

                                </span>

                            </div>

                            <button

                                className="remove-file-button"

                                onClick={removeFile}

                                aria-label="Remove selected file"

                                disabled={isAnalyzing}

                            >

                                <X size={18} />

                            </button>

                        </div>

                    )}

                    <button

                        className="primary-button analyze-button"

                        disabled={!selectedFile || isAnalyzing}

                        onClick={handleAnalyze}

                    >

                        {isAnalyzing ? (

                            <LoaderCircle size={17} />

                        ) : (

                            <Sparkles size={17} />

                        )}

                        {isAnalyzing

                            ? "Analyzing Resume..."

                            : "Analyze Resume"}

                    </button>

                    {isAnalyzing && (

                        <p className="file-hint">

                            Extracting skills and generating job matches...

                        </p>

                    )}

                </section>

                {/* Information panel */}

                <aside className="panel analyzer-info-panel">

                    <div className="panel-icon">

                        <ShieldCheck size={21} />

                    </div>

                    <h2>What will be analyzed?</h2>

                    <div className="analyzer-step">

                        <FileText size={19} />

                        <div>

                            <strong>Resume information</strong>

                            <p>Extract and clean your resume text.</p>

                        </div>

                    </div>

                    <div className="analyzer-step">

                        <Sparkles size={19} />

                        <div>

                            <strong>Skill identification</strong>

                            <p>Identify and normalize technical skills.</p>

                        </div>

                    </div>

                    <div className="analyzer-step">

                        <Target size={19} />

                        <div>

                            <strong>Career compatibility</strong>

                            <p>Predict job categories using machine learning.</p>

                        </div>

                    </div>

                    <div className="analyzer-step">

                        <BriefcaseBusiness size={19} />

                        <div>

                            <strong>Job recommendations</strong>

                            <p>Find matching jobs and identify skill gaps.</p>

                        </div>

                    </div>

                    <div className="analyzer-disclaimer">

                        Your resume is processed using the CareerLens AI

                        NLP and machine learning pipeline.

                    </div>

                </aside>

            </div>

            {/* Analysis results */}

            {result && (

                <div style={{ marginTop: "25px" }}>

                    {/* Success heading */}

                    <section className="panel analyzer-info-panel">

                        <div className="panel-heading">

                            <div>

                                <div className="welcome-tag">

                                    <CheckCircle2 size={14} />

                                    ANALYSIS COMPLETED

                                </div>

                                <h2>Resume Analysis Results</h2>

                                <p>{result.filename}</p>

                            </div>

                            <span className="panel-icon">

                                <ShieldCheck size={21} />

                            </span>

                        </div>

                        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "16px" }}>
                            <button
                                className="primary-button"
                                type="button"
                                onClick={handleDownloadReport}
                                disabled={isDownloadingReport}
                            >
                                {isDownloadingReport ? (
                                    <LoaderCircle size={16} />
                                ) : (
                                    <Download size={16} />
                                )}
                                {isDownloadingReport ? "Generating PDF..." : "Download PDF Report"}
                            </button>
                        </div>
                        {/* Summary cards */}

                        <div className="stats-grid" style={{

                            marginTop: "22px"

                        }}>

                            <div className="stat-card">

                                <div className="stat-heading">

                                    Skills Identified

                                    <Sparkles size={17} />

                                </div>

                                <div className="stat-value">

                                    {result.total_skills}

                                </div>

                                <div className="stat-foot">

                                    Extracted from resume

                                </div>

                            </div>

                            <div className="stat-card">

                                <div className="stat-heading">

                                    Job Matches

                                    <BriefcaseBusiness size={17} />

                                </div>

                                <div className="stat-value">

                                    {result.job_recommendations?.length || 0}

                                </div>

                                <div className="stat-foot">

                                    Recommended opportunities

                                </div>

                            </div>

                            <div className="stat-card">

                                <div className="stat-heading">

                                    Predicted Categories

                                    <Target size={17} />

                                </div>

                                <div className="stat-value">

                                    {result.top_predictions?.length || 0}

                                </div>

                                <div className="stat-foot">

                                    ML classification results

                                </div>

                            </div>

                            <div className="stat-card">

                                <div className="stat-heading">

                                    Resume Status

                                    <CheckCircle2 size={17} />

                                </div>

                                <div className="stat-value status-value">

                                    Analyzed

                                </div>

                                <div className="stat-foot">

                                    Processing successful

                                </div>

                            </div>

                        </div>

                        {/* Extracted skills */}

                        <div style={{ marginTop: "28px" }}>

                            <h3>

                                Skills Identified ({result.total_skills})

                            </h3>

                            {Object.entries(

                                result.skills_by_category || {}

                            ).map(([category, skills]) => (

                                <div

                                    key={category}

                                    style={{ marginTop: "18px" }}

                                >

                                    <strong>{category}</strong>

                                    <div style={{

                                        display: "flex",

                                        flexWrap: "wrap",

                                        gap: "8px",

                                        marginTop: "10px"

                                    }}>

                                        {(skills as string[]).map(skill => (

                                            <span

                                                key={skill}

                                                style={{

                                                    padding: "7px 12px",

                                                    borderRadius: "20px",

                                                    background: "#292044",

                                                    color: "#c4a5ff",

                                                    fontSize: "13px"

                                                }}

                                            >

                                                {skill}

                                            </span>

                                        ))}

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* ML predictions */}

                        <div style={{ marginTop: "32px" }}>

                            <h3>Top 3 Predicted Job Categories</h3>

                            {result.top_predictions?.map(

                                (prediction, index) => (

                                    <div

                                        key={`${prediction.category}-${index}`}

                                        style={{

                                            marginTop: "14px",

                                            padding: "15px",

                                            borderRadius: "12px",

                                            background: "#1b2337"

                                        }}

                                    >

                                        <div style={{

                                            display: "flex",

                                            justifyContent: "space-between",

                                            gap: "12px"

                                        }}>

                                            <strong>

                                                {index + 1}. {prediction.category}

                                            </strong>

                                            <strong style={{

                                                color: "#b99aff"

                                            }}>

                                                {formatScore(prediction.confidence)}%

                                            </strong>

                                        </div>

                                        <div style={{

                                            height: "7px",

                                            background: "#37445d",

                                            borderRadius: "10px",

                                            marginTop: "12px",

                                            overflow: "hidden"

                                        }}>

                                            <div style={{

                                                height: "100%",

                                                width: `${Math.min(100, Math.max(0, prediction.confidence))}%`,

                                                background: "#9870ed",

                                                borderRadius: "10px"

                                            }} />

                                        </div>

                                    </div>

                                )

                            )}

                        </div>

                        <p style={{

                            marginTop: "20px",

                            color: "#9ca9c4",

                            fontSize: "12px"

                        }}>

                            Classification confidence is a model estimate,

                            not a probability of getting hired.

                        </p>

                    </section>

                    {/* Job recommendations */}

                    <section

                        className="panel"

                        style={{ marginTop: "22px" }}

                    >

                        <div className="panel-heading">

                            <div>

                                <div className="welcome-tag">

                                    <Sparkles size={14} />

                                    AI-POWERED JOB MATCHING

                                </div>

                                <h2 style={{ marginTop: "10px" }}>

                                    Recommended Jobs

                                </h2>

                                <p>

                                    Jobs ranked using TF-IDF similarity

                                    and skill coverage.

                                </p>

                            </div>

                            <span className="panel-icon">

                                <BriefcaseBusiness size={20} />

                            </span>

                        </div>

                        {result.job_recommendations?.length > 0 ? (

                            result.job_recommendations.map((job, index) => (

                                <article

                                    key={`${job.job_title}-${job.company}-${index}`}

                                    style={{

                                        marginTop: "20px",

                                        padding: "21px",

                                        borderRadius: "13px",

                                        background: "#1b2337",

                                        border: "1px solid #293750"

                                    }}

                                >

                                    {/* Job information */}

                                    <div style={{

                                        display: "flex",

                                        justifyContent: "space-between",

                                        alignItems: "flex-start",

                                        gap: "16px",

                                        flexWrap: "wrap"

                                    }}>

                                        <div style={{ minWidth: 0 }}>

                                            <div className="welcome-tag">

                                                MATCH #{index + 1}

                                            </div>

                                            <h3 style={{

                                                marginTop: "8px"

                                            }}>

                                                {job.job_title}

                                            </h3>

                                            <p style={{

                                                color: "#b4bfd3",

                                                marginTop: "7px",

                                                fontSize: "13px"

                                            }}>

                                                {job.company}

                                            </p>

                                            <p style={{

                                                display: "flex",

                                                alignItems: "center",

                                                gap: "6px",

                                                color: "#8999b5",

                                                fontSize: "12px",

                                                marginTop: "8px"

                                            }}>

                                                <MapPin size={14} />

                                                {job.location}

                                            </p>

                                        </div>

                                        <div style={{

                                            textAlign: "right"

                                        }}>

                                            <div style={{

                                                fontSize: "28px",

                                                fontWeight: 700,

                                                color: "#b99aff"

                                            }}>

                                                {formatScore(job.compatibility_score)}%

                                            </div>

                                            <span style={{

                                                fontSize: "11px",

                                                color: "#9ca9c4"

                                            }}>

                                                Compatibility estimate

                                            </span>

                                        </div>

                                    </div>

                                    {/* Score metrics */}

                                    <div style={{

                                        display: "grid",

                                        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",

                                        gap: "12px",

                                        marginTop: "22px"

                                    }}>

                                        <div>

                                            <span style={{

                                                color: "#9ca9c4",

                                                fontSize: "11px"

                                            }}>

                                                Skill coverage

                                            </span>

                                            <h3 style={{

                                                color: "#80dcb9",

                                                marginTop: "5px"

                                            }}>

                                                {formatScore(job.skill_coverage)}%

                                            </h3>

                                        </div>

                                        <div>

                                            <span style={{

                                                color: "#9ca9c4",

                                                fontSize: "11px"

                                            }}>

                                                Text similarity

                                            </span>

                                            <h3 style={{

                                                color: "#b99aff",

                                                marginTop: "5px"

                                            }}>

                                                {formatScore(job.text_similarity)}%

                                            </h3>

                                        </div>

                                        <div>

                                            <span style={{

                                                color: "#9ca9c4",

                                                fontSize: "11px"

                                            }}>

                                                Skills matched

                                            </span>

                                            <h3 style={{

                                                color: "#80dcb9",

                                                marginTop: "5px"

                                            }}>

                                                {job.matching_skills.length}

                                            </h3>

                                        </div>

                                        <div>

                                            <span style={{

                                                color: "#9ca9c4",

                                                fontSize: "11px"

                                            }}>

                                                Skills to improve

                                            </span>

                                            <h3 style={{

                                                color: "#f5b56d",

                                                marginTop: "5px"

                                            }}>

                                                {job.missing_skills.length}

                                            </h3>

                                        </div>

                                    </div>

                                    {/* Compatibility bar */}

                                    <div style={{

                                        height: "7px",

                                        background: "#37445d",

                                        borderRadius: "10px",

                                        marginTop: "16px",

                                        overflow: "hidden"

                                    }}>

                                        <div style={{

                                            height: "100%",

                                            width: `${Math.min(100, Math.max(0, job.compatibility_score))}%`,

                                            background: "#9870ed",

                                            borderRadius: "10px"

                                        }} />

                                    </div>

                                    {/* Skills */}

                                    <div style={{

                                        display: "grid",

                                        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",

                                        gap: "22px",

                                        marginTop: "23px"

                                    }}>

                                        <div>

                                            <strong style={{

                                                color: "#80dcb9",

                                                fontSize: "12px"

                                            }}>

                                                <CheckCircle2

                                                    size={14}

                                                    style={{

                                                        display: "inline",

                                                        marginRight: "5px"

                                                    }}

                                                />

                                                MATCHED SKILLS

                                            </strong>

                                            <div style={{

                                                display: "flex",

                                                flexWrap: "wrap",

                                                gap: "7px",

                                                marginTop: "12px"

                                            }}>

                                                {job.matching_skills.length > 0 ? (

                                                    job.matching_skills.map(skill => (

                                                        <span

                                                            key={skill}

                                                            style={{

                                                                padding: "6px 10px",

                                                                borderRadius: "7px",

                                                                background: "#183b3b",

                                                                color: "#83e0c5",

                                                                fontSize: "11px"

                                                            }}

                                                        >

                                                            {skill}

                                                        </span>

                                                    ))

                                                ) : (

                                                    <span style={{

                                                        color: "#9ca9c4",

                                                        fontSize: "12px"

                                                    }}>

                                                        No matching skills found.

                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                        <div>

                                            <strong style={{

                                                color: "#f5b56d",

                                                fontSize: "12px"

                                            }}>

                                                <AlertCircle

                                                    size={14}

                                                    style={{

                                                        display: "inline",

                                                        marginRight: "5px"

                                                    }}

                                                />

                                                SKILLS TO IMPROVE

                                            </strong>

                                            <div style={{

                                                display: "flex",

                                                flexWrap: "wrap",

                                                gap: "7px",

                                                marginTop: "12px"

                                            }}>

                                                {job.missing_skills.length > 0 ? (

                                                    job.missing_skills.map(skill => (

                                                        <span

                                                            key={skill}

                                                            style={{

                                                                padding: "6px 10px",

                                                                borderRadius: "7px",

                                                                background: "#443324",

                                                                color: "#ffc184",

                                                                fontSize: "11px"

                                                            }}

                                                        >

                                                            {skill}

                                                        </span>

                                                    ))

                                                ) : (

                                                    <span style={{

                                                        color: "#83e0c5",

                                                        fontSize: "12px"

                                                    }}>

                                                        No missing skills identified.

                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                    </div>

                                    {/* Learning recommendations */}

                                    {job.learning_recommendations.length > 0 && (

                                        <div style={{

                                            marginTop: "22px",

                                            padding: "16px",

                                            borderRadius: "10px",

                                            background: "#24243e"

                                        }}>

                                            <strong style={{

                                                color: "#c4a5ff",

                                                fontSize: "13px"

                                            }}>

                                                <BookOpen

                                                    size={15}

                                                    style={{

                                                        display: "inline",

                                                        marginRight: "7px"

                                                    }}

                                                />

                                                Learning Recommendations

                                            </strong>

                                            {job.learning_recommendations.map(item => (

                                                <div

                                                    key={item.skill}

                                                    style={{ marginTop: "13px" }}

                                                >

                                                    <strong style={{

                                                        fontSize: "12px"

                                                    }}>

                                                        {item.skill}

                                                    </strong>

                                                    <p style={{

                                                        color: "#aebbd3",

                                                        fontSize: "12px",

                                                        marginTop: "5px",

                                                        lineHeight: 1.6

                                                    }}>

                                                        {item.recommendation}

                                                    </p>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                </article>

                            ))

                        ) : (

                            <div style={{

                                padding: "25px",

                                textAlign: "center",

                                color: "#aebbd3"

                            }}>

                                No job recommendations are available.

                            </div>

                        )}

                        <p style={{

                            marginTop: "20px",

                            color: "#8999b5",

                            fontSize: "11px",

                            lineHeight: 1.7

                        }}>

                            Recommendations are generated from the

                            project's prepared job dataset. Compatibility

                            scores are estimates and do not guarantee

                            employment.

                        </p>

                    </section>

                    {/* Analyze another resume */}

                    <div style={{

                        display: "flex",

                        justifyContent: "center",

                        marginTop: "24px"

                    }}>

                        <button

                            className="primary-button"

                            onClick={() => {

                                removeFile();

                                window.scrollTo({

                                    top: 0,

                                    behavior: "smooth"

                                });

                            }}

                        >

                            <RefreshCw size={16} />

                            Analyze Another Resume

                        </button>

                    </div>

                </div>

            )}

        </div>

    );

}

export default ResumeAnalyzer;


