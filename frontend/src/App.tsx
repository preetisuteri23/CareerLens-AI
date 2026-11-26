import { useState } from "react";
import {
  LayoutDashboard,
  House,
  FileText,
  BriefcaseBusiness,
  Target,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  UploadCloud,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  CircleUserRound,
  GraduationCap,
  TrendingUp,
  Lightbulb,
  Code2,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import "./App.css";
import Home from "./pages/Home";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobRecommendations from "./pages/JobRecommendations";
import SkillAnalysis from "./pages/SkillAnalysis";

const navigation = [
  { label: "Home", icon: House },
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Resume Analyzer", icon: FileText },
  { label: "Job Matches", icon: BriefcaseBusiness },
  { label: "Skill Analysis", icon: Target },
  { label: "Career Insights", icon: ChartNoAxesCombined },
];

const chartData = [
  { name: "Python", score: 90 },
  { name: "SQL", score: 75 },
  { name: "React", score: 82 },
  { name: "ML", score: 68 },
  { name: "Cloud", score: 55 },
];


const careerPredictionData = [
  { role: "Software Developer", score: 82 },
  { role: "Data Analyst", score: 74 },
  { role: "ML Engineer", score: 69 },
];

function CareerInsights() {
  return (
    <div className="dashboard">
      <section className="welcome-section">
        <div>
          <div className="welcome-tag">
            <ChartNoAxesCombined size={14} />
            AI-POWERED CAREER INTELLIGENCE
          </div>
          <h1>Career Insights</h1>
          <p>
            Explore potential career directions, understand your strengths
            and plan the next steps in your professional journey.
          </p>
        </div>
        <div className="date-label">CAREER EXPLORATION · 2026</div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-heading">
            <span>Career paths explored</span>
            <BriefcaseBusiness size={19} />
          </div>
          <div className="stat-value">3</div>
          <div className="stat-foot">Illustrative role predictions</div>
        </div>
        <div className="stat-card">
          <div className="stat-heading">
            <span>Top role match</span>
            <Target size={19} />
          </div>
          <div className="stat-value status-value">82/100</div>
          <div className="stat-foot">Ranking score preview</div>
        </div>
        <div className="stat-card">
          <div className="stat-heading">
            <span>Skills to strengthen</span>
            <GraduationCap size={19} />
          </div>
          <div className="stat-value">4</div>
          <div className="stat-foot">Based on illustrative skill gaps</div>
        </div>
        <div className="stat-card">
          <div className="stat-heading">
            <span>Career planning</span>
            <TrendingUp size={19} />
          </div>
          <div className="stat-value status-value">Ready</div>
          <div className="stat-foot">Explore your next learning steps</div>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel insights-panel">
          <div className="panel-heading">
            <div>
              <h2>Potential Career Directions</h2>
              <p>Example ranking scores for the frontend preview.</p>
            </div>
            <span className="panel-icon"><Target size={19} /></span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={careerPredictionData}
                layout="vertical"
                margin={{ left: 12, right: 18 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#273148" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="#8290a8"
                  fontSize={11}
                />
                <YAxis
                  dataKey="role"
                  type="category"
                  stroke="#b2bdd0"
                  fontSize={11}
                  width={112}
                />
                <Tooltip
                  formatter={(value) => [`${value}/100`, "Illustrative ranking score"]}
                  contentStyle={{
                    background: "#171f31",
                    border: "1px solid #39445b",
                    borderRadius: "10px",
                    color: "#ffffff",
                  }}
                />
                <Bar dataKey="score" fill="#9275f5" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-note">
            <Lightbulb size={14} />
            These are illustrative scores, not hiring probabilities or actual predictions.
          </p>
        </div>

        <div className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Career Planning Guide</h2>
              <p>Practical steps to move forward.</p>
            </div>
            <span className="panel-icon"><GraduationCap size={19} /></span>
          </div>
          <div className="progress-item">
            <FileText size={19} />
            <div>
              <strong>Review your resume</strong>
              <span>Identify your current skills and experience.</span>
            </div>
          </div>
          <div className="progress-item pending">
            <Code2 size={19} />
            <div>
              <strong>Build role-specific skills</strong>
              <span>Practice the skills required for your target role.</span>
            </div>
          </div>
          <div className="progress-item pending">
            <BriefcaseBusiness size={19} />
            <div>
              <strong>Compare job requirements</strong>
              <span>Use job matches to understand role expectations.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bottom-grid">
        <div className="panel recommendation-panel">
          <div className="recommendation-icon"><Lightbulb size={23} /></div>
          <h2>Make your next move with a plan.</h2>
          <p>
            Start with a resume analysis, review the recommended roles and
            focus on the skills that can help you progress.
          </p>
          <p className="chart-note">
            Career insights will be generated from your resume and the project's
            classification model when backend integration is completed.
          </p>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 CareerLens AI</span>
        <span>Intelligent insights. Better career decisions.</span>
      </footer>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>

          <div>
            <h2>
              CareerLens<span> AI</span>
            </h2>
            <p>YOUR CAREER COMPANION</p>
          </div>

          <button
            className="close-menu"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${activePage === item.label ? "active" : ""
                  }`}
                onClick={() => {
                  setActivePage(item.label);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>

                {activePage === item.label && (
                  <span className="active-indicator" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={21} />
            <h3>Unlock your potential</h3>
            <p>Build a stronger career with intelligent insights.</p>
            <span>
              Explore features <ArrowUpRight size={14} />
            </span>
          </div>

          <button
            className="nav-item settings-item"
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">P</div>

            <div className="profile-info">
              <strong>My Profile</strong>
              <span>Career Explorer</span>
            </div>

            <CircleUserRound size={20} />
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={15} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </div>

            <button
              className="icon-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="top-avatar">P</div>
          </div>
        </header>

        {activePage === "Home" ? (
          <Home
            onGetStarted={() => setActivePage("Resume Analyzer")}
          />
        ) : activePage === "Resume Analyzer" ? (
          <ResumeAnalyzer />
        ) : activePage === "Job Matches" ? (
          <JobRecommendations />
        ) : activePage === "Skill Analysis" ? (
          <SkillAnalysis />
        ) : activePage === "Career Insights" ? (
          <CareerInsights />
        ) : (
          <div className="dashboard">
            <section className="welcome-section">
              <div>
                <div className="welcome-tag">
                  <Sparkles size={14} />
                  AI-POWERED CAREER PLATFORM
                </div>

                <h1>
                  {activePage === "Dashboard"
                    ? "Welcome to your dashboard"
                    : activePage}
                </h1>

                <p>
                  Your career journey starts here. Discover your potential
                  and make smarter career decisions.
                </p>
              </div>

              <div className="date-label">
                CAREER OVERVIEW · 2026
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-heading">
                  <span>Resume Score</span>
                  <FileText size={19} />
                </div>
                <div className="stat-value">
                  --<small>/100</small>
                </div>
                <div className="stat-foot">
                  Upload a resume to begin
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Job Matches</span>
                  <BriefcaseBusiness size={19} />
                </div>
                <div className="stat-value">--</div>
                <div className="stat-foot">
                  Awaiting resume analysis
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Skills Identified</span>
                  <Target size={19} />
                </div>
                <div className="stat-value">--</div>
                <div className="stat-foot">
                  Your skills will appear here
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Profile Status</span>
                  <ChartNoAxesCombined size={19} />
                </div>
                <div className="stat-value status-value">New</div>
                <div className="stat-foot">
                  Complete your first analysis
                </div>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel resume-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Resume Intelligence</h2>
                    <p>Start with your latest resume</p>
                  </div>

                  <span className="panel-icon">
                    <Sparkles size={19} />
                  </span>
                </div>

                <div className="upload-area">
                  <div className="upload-icon">
                    <UploadCloud size={30} />
                  </div>

                  <h3>Upload your resume</h3>

                  <p>
                    Let CareerLens AI analyze your skills, experience
                    and career potential.
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Resume Analyzer")}
                  >
                    <UploadCloud size={17} />
                    Get started
                  </button>

                  <span className="file-hint">
                    PDF or DOCX · Maximum 5 MB
                  </span>
                </div>
              </div>

              <div className="panel insights-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Skills Overview</h2>
                    <p>Illustrative skill profile</p>
                  </div>

                  <span className="panel-icon">
                    <Target size={19} />
                  </span>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      layout="vertical"
                      margin={{ left: 0, right: 15 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#273148"
                        horizontal={false}
                      />

                      <XAxis
                        type="number"
                        domain={[0, 100]}
                        stroke="#8290a8"
                        fontSize={11}
                      />

                      <YAxis
                        dataKey="name"
                        type="category"
                        stroke="#b2bdd0"
                        fontSize={12}
                        width={55}
                      />

                      <Tooltip
                        contentStyle={{
                          background: "#171f31",
                          border: "1px solid #39445b",
                          borderRadius: "10px",
                          color: "#ffffff",
                        }}
                      />

                      <Bar
                        dataKey="score"
                        fill="#9275f5"
                        radius={[0, 6, 6, 0]}
                        barSize={13}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <p className="chart-note">
                  <Sparkles size={14} />
                  Sample data only — actual skills will come from your resume.
                </p>
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel activity-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Career Progress</h2>
                    <p>Your next steps</p>
                  </div>
                </div>

                <div className="progress-item">
                  <CheckCircle2 size={19} />
                  <div>
                    <strong>Set up your workspace</strong>
                    <span>CareerLens AI is ready</span>
                  </div>
                  <span className="task-status">Done</span>
                </div>

                <div className="progress-item pending">
                  <CircleUserRound size={19} />
                  <div>
                    <strong>Upload your resume</strong>
                    <span>Start your career analysis</span>
                  </div>
                  <span className="task-status pending-label">
                    Next
                  </span>
                </div>

                <div className="progress-item pending">
                  <Target size={19} />
                  <div>
                    <strong>Explore skill gaps</strong>
                    <span>Discover areas to improve</span>
                  </div>
                  <span className="task-status pending-label">
                    Later
                  </span>
                </div>
              </div>

              <div className="panel recommendation-panel">
                <div className="recommendation-icon">
                  <Sparkles size={23} />
                </div>

                <h2>Your next opportunity awaits.</h2>

                <p>
                  Analyze your resume to discover relevant roles,
                  identify skill gaps and plan your career growth.
                </p>

                <button
                  className="text-button"
                  onClick={() => setActivePage("Resume Analyzer")}
                >
                  Analyze my resume <ArrowUpRight size={16} />
                </button>
              </div>
            </section>

            <footer className="footer">
              <span>© 2026 CareerLens AI</span>
              <span>
                Intelligent insights. Better career decisions.
              </span>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
