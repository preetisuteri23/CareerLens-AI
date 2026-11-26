
import {
    ArrowRight,
    Sparkles,
    FileText,
    BriefcaseBusiness,
    Target,
    ChartNoAxesCombined,
    CheckCircle2,
} from "lucide-react";

interface HomeProps {
    onGetStarted: () => void;
}

function Home({ onGetStarted }: HomeProps) {
    const features = [
        {
            icon: FileText,
            title: "Resume Analysis",
            description:
                "Extract important information and identify skills from your resume.",
        },
        {
            icon: BriefcaseBusiness,
            title: "Intelligent Job Matching",
            description:
                "Discover relevant job opportunities based on your profile.",
        },
        {
            icon: Target,
            title: "Skill Gap Analysis",
            description:
                "Identify missing skills and discover what you can improve.",
        },
        {
            icon: ChartNoAxesCombined,
            title: "Career Insights",
            description:
                "Explore predicted career categories and useful analytics.",
        },
    ];

    return (
        <div className="dashboard home-page">
            <section className="home-hero">
                <div className="welcome-tag">
                    <Sparkles size={15} />
                    AI-POWERED CAREER PLATFORM
                </div>

                <h1>
                    Build your future with
                    <span> CareerLens AI.</span>
                </h1>

                <p>
                    Understand your skills, discover relevant opportunities,
                    identify skill gaps and make smarter career decisions
                    with intelligent resume analysis.
                </p>

                <button className="primary-button" onClick={onGetStarted}>
                    Analyze my resume
                    <ArrowRight size={17} />
                </button>

                <div className="home-trust-note">
                    <CheckCircle2 size={15} />
                    Your career journey starts with one resume.
                </div>
            </section>

            <section className="home-features">
                <div className="home-section-heading">
                    <span>WHAT YOU CAN DO</span>
                    <h2>Everything you need to move forward</h2>
                    <p>
                        Explore the tools designed to support your career journey.
                    </p>
                </div>

                <div className="feature-grid">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article className="panel feature-card" key={feature.title}>
                                <div className="panel-icon">
                                    <Icon size={21} />
                                </div>

                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </article>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default Home;
