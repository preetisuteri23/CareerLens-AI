
import { useEffect, useState } from "react";
import {
    BriefcaseBusiness,
    MapPin,
    Clock3,
    SlidersHorizontal,
    TrendingUp,
    CheckCircle2,
    AlertCircle,
    Sparkles,
    GraduationCap,
    BookOpen,
    FileText,
} from "lucide-react";

interface LearningRecommendation {
    skill: string;
    recommendation: string;
}

interface JobRecommendation {
    job_title: string;
    company: string;
    location: string;
    compatibility_score: number;
    text_similarity: number;
    skill_coverage: number;
    matching_skills: string[];
    missing_skills: string[];
    learning_recommendations: LearningRecommendation[];
}

interface AnalysisResult {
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

const STORAGE_KEY = "careerLensAnalysisResult";

function JobRecommendations() {
    const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

    useEffect(() => {
        const loadResults = () => {
            try {
                const savedResult = localStorage.getItem(STORAGE_KEY);

                if (savedResult) {
                    setAnalysis(JSON.parse(savedResult));
                } else {
                    setAnalysis(null);
                }
            } catch (error) {
                console.error("Unable to load job recommendations:", error);
                setAnalysis(null);
            }
        };

        loadResults();

        window.addEventListener("focus", loadResults);

        return () => {
            window.removeEventListener("focus", loadResults);
        };
    }, []);

    const jobs = analysis?.job_recommendations ?? [];

    const topScore =
        jobs.length > 0
            ? Math.max(...jobs.map((job) => Number(job.compatibility_score) || 0))
            : 0;

    return (
        <div className="job-page">
            <style>{`
                .job-page {
                    padding: 34px 38px;
                    max-width: 1500px;
                    margin: auto;
                    color: #f2f3fa;
                }

                .job-heading {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    gap: 20px;
                    margin-bottom: 27px;
                }

                .job-eyebrow {
                    color: #b79dff;
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 1.5px;
                    margin-bottom: 13px;
                }

                .job-heading h1 {
                    font-size: 29px;
                    letter-spacing: -1px;
                    margin: 0;
                }

                .job-heading p {
                    color: #929fb6;
                    font-size: 12px;
                    line-height: 1.7;
                    margin-top: 10px;
                }

                .job-summary {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 15px;
                    margin-bottom: 22px;
                }

                .job-summary-card, .job-card {
                    background: #121b2e;
                    border: 1px solid #263249;
                    border-radius: 12px;
                }

                .job-summary-card { padding: 19px; }

                .job-summary-label {
                    color: #9ca9c0;
                    font-size: 11px;
                    display: flex;
                    justify-content: space-between;
                }

                .job-summary-value {
                    font-size: 27px;
                    font-weight: 700;
                    margin-top: 14px;
                }

                .job-summary-note {
                    color: #8592aa;
                    font-size: 10px;
                    margin-top: 7px;
                }

                .job-toolbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 12px;
                    margin: 25px 0 17px;
                }

                .job-toolbar h2 {
                    font-size: 15px;
                    margin: 0;
                }

                .job-toolbar p {
                    font-size: 10px;
                    color: #8592aa;
                    margin-top: 6px;
                }

                .job-filter {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    background: #151f33;
                    border: 1px solid #29364e;
                    color: #b8c3d7;
                    padding: 10px 13px;
                    border-radius: 8px;
                    font-size: 11px;
                }

                .job-card {
                    padding: 21px;
                    margin-bottom: 14px;
                }

                .job-card-top {
                    display: flex;
                    justify-content: space-between;
                    gap: 15px;
                }

                .job-title-row {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    min-width: 0;
                }

                .job-icon {
                    width: 43px;
                    height: 43px;
                    border-radius: 11px;
                    background: #282448;
                    color: #b69dff;
                    display: grid;
                    place-items: center;
                    flex-shrink: 0;
                }

                .job-title-row h3 {
                    font-size: 14px;
                    margin: 0 0 6px;
                }

                .job-company {
                    font-size: 11px;
                    color: #a2aec3;
                }

                .job-meta {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 15px;
                    color: #8997af;
                    font-size: 10px;
                    margin: 15px 0;
                }

                .job-meta span {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .job-score {
                    text-align: right;
                    min-width: 105px;
                }

                .job-score strong {
                    color: #bca5ff;
                    font-size: 25px;
                }

                .job-score span {
                    display: block;
                    font-size: 9px;
                    color: #8997af;
                    margin-top: 4px;
                }

                .job-progress {
                    height: 6px;
                    background: #27334a;
                    border-radius: 10px;
                    overflow: hidden;
                    margin: 14px 0 18px;
                }

                .job-progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #9275f5, #b69dff);
                    border-radius: 10px;
                }

                .job-skills {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                .job-skills h4 {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 10px;
                    margin: 0 0 10px;
                }

                .matched-heading { color: #75d6aa; }
                .missing-heading { color: #e6b46f; }

                .skill-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 7px;
                }

                .skill-tag {
                    padding: 6px 9px;
                    border-radius: 6px;
                    font-size: 9px;
                    background: #1c3040;
                    color: #a8dfc4;
                    border: 1px solid #294b45;
                }

                .skill-tag.missing {
                    background: #352b27;
                    color: #e6bc91;
                    border-color: #594333;
                }

                .learning-box {
                    margin-top: 20px;
                    padding: 15px;
                    border-radius: 9px;
                    background: #211e40;
                    border: 1px solid #403568;
                }

                .learning-box h4 {
                    color: #c2a9ff;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin: 0 0 12px;
                }

                .learning-item {
                    margin-top: 10px;
                    color: #c4cce0;
                    font-size: 10px;
                    line-height: 1.6;
                }

                .learning-item strong {
                    color: #d1bdff;
                    display: block;
                }

                .job-disclaimer {
                    margin-top: 20px;
                    padding: 13px 15px;
                    border: 1px solid #403568;
                    background: #211e40;
                    color: #b8addc;
                    border-radius: 9px;
                    font-size: 10px;
                    line-height: 1.7;
                }

                .job-empty {
                    background: #121b2e;
                    border: 1px solid #263249;
                    border-radius: 13px;
                    padding: 45px 25px;
                    text-align: center;
                }

                .job-empty-icon {
                    width: 58px;
                    height: 58px;
                    display: grid;
                    place-items: center;
                    margin: 0 auto 17px;
                    background: #282448;
                    color: #b69dff;
                    border-radius: 15px;
                }

                .job-empty h2 {
                    font-size: 17px;
                    margin-bottom: 10px;
                }

                .job-empty p {
                    color: #929fb6;
                    font-size: 12px;
                    line-height: 1.7;
                    max-width: 440px;
                    margin: 0 auto;
                }

                @media(max-width: 850px) {
                    .job-page { padding: 25px 18px; }
                    .job-summary { grid-template-columns: 1fr; }
                }

                @media(max-width: 600px) {
                    .job-heading, .job-toolbar {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .job-skills { grid-template-columns: 1fr; }
                    .job-score strong { font-size: 20px; }
                    .job-card { padding: 15px; }
                }
            `}</style>

            <div className="job-heading">
                <div>
                    <div className="job-eyebrow">
                        <Sparkles size={12} /> AI JOB MATCHING
                    </div>

                    <h1>Job Recommendations</h1>

                    <p>
                        Discover relevant career opportunities based on your
                        analyzed resume, skills and professional profile.
                    </p>
                </div>

                <div style={{ color: "#8995ad", fontSize: 10 }}>
                    CAREER MATCHING
                </div>
            </div>

            {analysis && jobs.length > 0 ? (
                <>
                    <div className="job-summary">
                        <div className="job-summary-card">
                            <div className="job-summary-label">
                                Recommended Jobs
                                <BriefcaseBusiness size={17} />
                            </div>

                            <div className="job-summary-value">
                                {jobs.length}
                            </div>

                            <div className="job-summary-note">
                                Personalized resume matches
                            </div>
                        </div>

                        <div className="job-summary-card">
                            <div className="job-summary-label">
                                Top Compatibility
                                <TrendingUp size={17} />
                            </div>

                            <div
                                className="job-summary-value"
                                style={{ color: "#bca5ff" }}
                            >
                                {topScore.toFixed(2)}%
                            </div>

                            <div className="job-summary-note">
                                Highest estimated matching score
                            </div>
                        </div>

                        <div className="job-summary-card">
                            <div className="job-summary-label">
                                Matching Method
                                <GraduationCap size={17} />
                            </div>

                            <div
                                className="job-summary-value"
                                style={{ fontSize: 20 }}
                            >
                                AI + NLP
                            </div>

                            <div className="job-summary-note">
                                TF-IDF and skill coverage
                            </div>
                        </div>
                    </div>

                    <div className="job-toolbar">
                        <div>
                            <h2>Recommended Jobs</h2>
                            <p>
                                Personalized results for {analysis.filename}
                            </p>
                        </div>

                        <div className="job-filter">
                            <SlidersHorizontal size={14} />
                            Ranked by compatibility
                        </div>
                    </div>

                    {jobs.map((job, index) => (
                        <article
                            className="job-card"
                            key={`${job.job_title}-${job.company}-${index}`}
                        >
                            <div className="job-card-top">
                                <div className="job-title-row">
                                    <div className="job-icon">
                                        <BriefcaseBusiness size={21} />
                                    </div>

                                    <div>
                                        <h3>{job.job_title}</h3>
                                        <div className="job-company">
                                            {job.company}
                                        </div>
                                    </div>
                                </div>

                                <div className="job-score">
                                    <strong>
                                        {Number(job.compatibility_score).toFixed(2)}%
                                    </strong>
                                    <span>Compatibility estimate</span>
                                </div>
                            </div>

                            <div className="job-meta">
                                <span>
                                    <MapPin size={13} />
                                    {job.location || "Location not specified"}
                                </span>

                                <span>
                                    <Clock3 size={13} />
                                    Resume-based match
                                </span>

                                <span>
                                    <CheckCircle2 size={13} />
                                    Rank #{index + 1}
                                </span>
                            </div>

                            <div className="job-progress">
                                <div
                                    className="job-progress-fill"
                                    style={{
                                        width: `${Math.min(
                                            100,
                                            Math.max(
                                                0,
                                                Number(job.compatibility_score) || 0
                                            )
                                        )}%`,
                                    }}
                                />
                            </div>

                            <div className="job-meta">
                                <span>
                                    Skill coverage:{" "}
                                    {Number(job.skill_coverage).toFixed(2)}%
                                </span>

                                <span>
                                    Text similarity:{" "}
                                    {Number(job.text_similarity).toFixed(2)}%
                                </span>
                            </div>

                            <div className="job-skills">
                                <div>
                                    <h4 className="matched-heading">
                                        <CheckCircle2 size={13} />
                                        MATCHED SKILLS
                                    </h4>

                                    <div className="skill-tags">
                                        {(job.matching_skills || []).length > 0 ? (
                                            job.matching_skills.map((skill) => (
                                                <span
                                                    className="skill-tag"
                                                    key={skill}
                                                >
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="job-company">
                                                No matched skills listed
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="missing-heading">
                                        <AlertCircle size={13} />
                                        SKILLS TO IMPROVE
                                    </h4>

                                    <div className="skill-tags">
                                        {(job.missing_skills || []).length > 0 ? (
                                            job.missing_skills.map((skill) => (
                                                <span
                                                    className="skill-tag missing"
                                                    key={skill}
                                                >
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="job-company">
                                                No skill gaps identified
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {(job.learning_recommendations || []).length > 0 && (
                                <div className="learning-box">
                                    <h4>
                                        <BookOpen size={15} />
                                        Learning Recommendations
                                    </h4>

                                    {job.learning_recommendations.map(
                                        (item, itemIndex) => (
                                            <div
                                                className="learning-item"
                                                key={`${item.skill}-${itemIndex}`}
                                            >
                                                <strong>{item.skill}</strong>
                                                {item.recommendation}
                                            </div>
                                        )
                                    )}
                                </div>
                            )}
                        </article>
                    ))}

                    <div className="job-disclaimer">
                        <Sparkles size={13} /> These recommendations are
                        generated from your uploaded resume and the project's
                        prepared job dataset. They are not verified live
                        vacancies. Compatibility is an estimate based on skill
                        coverage and text similarity, not a probability of
                        being hired.
                    </div>
                </>
            ) : (
                <div className="job-empty">
                    <div className="job-empty-icon">
                        <FileText size={27} />
                    </div>

                    <h2>No personalized job matches yet</h2>

                    <p>
                        Upload and analyze your resume first. CareerLens AI
                        will then display your recommended jobs, compatibility
                        estimates, matched skills and areas to improve here.
                    </p>
                </div>
            )}
        </div>
    );
}

export default JobRecommendations;

