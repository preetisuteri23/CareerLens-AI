
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import {
    Target,
    BookOpen,
    TrendingUp,
    CheckCircle2,
    AlertCircle,
    Clock,
    Lightbulb,
    GraduationCap,
} from "lucide-react";

function SkillAnalysis() {
    const skillData = [
        { skill: "Python", current: 90, required: 90 },
        { skill: "SQL", current: 65, required: 85 },
        { skill: "Machine Learning", current: 60, required: 90 },
        { skill: "React", current: 75, required: 85 },
        { skill: "Django", current: 0, required: 75 },
        { skill: "Cloud Computing", current: 40, required: 80 },
    ];

    const skillGaps = [
        {
            name: "Django",
            category: "Backend Development",
            priority: "High",
            duration: "2–3 weeks",
            recommendation: "Learn Django fundamentals, models, views and REST APIs.",
        },
        {
            name: "Machine Learning",
            category: "Artificial Intelligence",
            priority: "High",
            duration: "3–4 weeks",
            recommendation: "Practice supervised learning, model training and evaluation.",
        },
        {
            name: "Cloud Computing",
            category: "Cloud and DevOps",
            priority: "Medium",
            duration: "2 weeks",
            recommendation: "Explore cloud fundamentals, deployment and AWS services.",
        },
        {
            name: "SQL",
            category: "Databases",
            priority: "Medium",
            duration: "1–2 weeks",
            recommendation: "Practice joins, subqueries and database optimization.",
        },
    ];

    const priorityClass = (priority: string) =>
        priority.toLowerCase();

    return (
        <div className="skill-analysis-page">
            <div className="skill-page-heading">
                <div>
                    <span className="section-eyebrow">
                        <Target size={15} /> AI SKILL INTELLIGENCE
                    </span>
                    <h1>Skill Gap Analysis</h1>
                    <p>
                        Understand your current skills, identify missing competencies
                        and build a focused learning roadmap.
                    </p>
                </div>

                <span className="skill-heading-label">
                    CAREER DEVELOPMENT
                </span>
            </div>

            <div className="skill-summary-grid">
                <div className="skill-summary-card">
                    <div className="skill-summary-top">
                        <span>Skills Identified</span>
                        <Target size={20} />
                    </div>
                    <h2>12</h2>
                    <p>Sample profile skills</p>
                </div>

                <div className="skill-summary-card">
                    <div className="skill-summary-top">
                        <span>Skills Matched</span>
                        <CheckCircle2 size={20} />
                    </div>
                    <h2>8</h2>
                    <p>Skills meeting requirements</p>
                </div>

                <div className="skill-summary-card">
                    <div className="skill-summary-top">
                        <span>Skill Gaps</span>
                        <AlertCircle size={20} />
                    </div>
                    <h2>4</h2>
                    <p>Areas to improve</p>
                </div>

                <div className="skill-summary-card">
                    <div className="skill-summary-top">
                        <span>Skill Coverage</span>
                        <TrendingUp size={20} />
                    </div>
                    <h2>68%</h2>
                    <p>Illustrative coverage estimate</p>
                </div>
            </div>

            <div className="skill-analysis-grid">
                <section className="skill-panel skill-chart-panel">
                    <div className="skill-panel-heading">
                        <div>
                            <h2>Current Skills vs Required Skills</h2>
                            <p>Compare your skill levels with a sample job profile.</p>
                        </div>
                        <div className="skill-panel-icon">
                            <TrendingUp size={20} />
                        </div>
                    </div>

                    <div className="skill-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={skillData}
                                layout="vertical"
                                margin={{ top: 8, right: 20, left: 12, bottom: 8 }}
                                barGap={5}
                            >
                                <CartesianGrid
                                    stroke="#293550"
                                    strokeDasharray="3 3"
                                    horizontal={false}
                                />
                                <XAxis
                                    type="number"
                                    domain={[0, 100]}
                                    stroke="#8292b5"
                                    tick={{ fill: "#9baac8", fontSize: 11 }}
                                />
                                <YAxis
                                    type="category"
                                    dataKey="skill"
                                    width={115}
                                    stroke="#8292b5"
                                    tick={{ fill: "#c4cce0", fontSize: 11 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: "#151e32",
                                        border: "1px solid #394766",
                                        borderRadius: "10px",
                                        color: "#ffffff",
                                    }}
                                />
                                <Bar
                                    dataKey="current"
                                    name="Current level"
                                    fill="#9875f5"
                                    radius={[0, 5, 5, 0]}
                                    barSize={9}
                                />
                                <Bar
                                    dataKey="required"
                                    name="Required level"
                                    fill="#3d5275"
                                    radius={[0, 5, 5, 0]}
                                    barSize={9}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="skill-chart-legend">
                        <span><i className="legend-current" /> Current skills</span>
                        <span><i className="legend-required" /> Required skills</span>
                    </div>
                </section>

                <section className="skill-panel skill-overview-panel">
                    <div className="skill-panel-heading">
                        <div>
                            <h2>Learning Overview</h2>
                            <p>Your suggested improvement areas.</p>
                        </div>
                        <div className="skill-panel-icon">
                            <GraduationCap size={20} />
                        </div>
                    </div>

                    <div className="learning-overview">
                        <div className="learning-overview-icon">
                            <BookOpen size={22} />
                        </div>
                        <div>
                            <h3>4 Skills to Improve</h3>
                            <p>Focus on the identified skill gaps.</p>
                        </div>
                    </div>

                    <div className="learning-stat">
                        <span>High priority</span>
                        <strong>2 skills</strong>
                    </div>

                    <div className="learning-stat">
                        <span>Medium priority</span>
                        <strong>2 skills</strong>
                    </div>

                    <div className="learning-tip">
                        <Lightbulb size={19} />
                        <p>
                            Start with high-priority skills that are important
                            for your target career role.
                        </p>
                    </div>
                </section>
            </div>

            <section className="skill-panel skill-gaps-panel">
                <div className="skill-panel-heading">
                    <div>
                        <h2>Identified Skill Gaps</h2>
                        <p>Recommended skills and learning priorities.</p>
                    </div>
                    <div className="skill-panel-icon">
                        <AlertCircle size={20} />
                    </div>
                </div>

                <div className="skill-gap-list">
                    {skillGaps.map((gap) => (
                        <article className="skill-gap-item" key={gap.name}>
                            <div className="skill-gap-main">
                                <div className="skill-gap-icon">
                                    <BookOpen size={19} />
                                </div>

                                <div className="skill-gap-info">
                                    <h3>{gap.name}</h3>
                                    <p>{gap.category}</p>
                                </div>
                            </div>

                            <div className="skill-gap-recommendation">
                                <span>Learning recommendation</span>
                                <p>{gap.recommendation}</p>
                            </div>

                            <div className="skill-gap-duration">
                                <Clock size={15} />
                                {gap.duration}
                            </div>

                            <span className={`priority-badge ${priorityClass(gap.priority)}`}>
                                {gap.priority} Priority
                            </span>
                        </article>
                    ))}
                </div>
            </section>

            <div className="skill-analysis-disclaimer">
                <Lightbulb size={16} />
                These are illustrative sample values for the frontend.
                Actual skill gaps and recommendations will be generated
                from resume analysis and job matching.
            </div>
        </div>
    );
}

export default SkillAnalysis;
