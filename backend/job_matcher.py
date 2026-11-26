import json
import re
from pathlib import Path

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


# Resolve paths from the project root, even when this file is imported by FastAPI.
BASE_DIR = Path(__file__).resolve().parent.parent
JOBS_PATH = BASE_DIR / "data" / "processed" / "it_jobs_clean.json"
SKILLS_PATH = BASE_DIR / "data" / "processed" / "skills_dictionary.json"


# Load the cleaned IT job dataset.
with open(JOBS_PATH, "r", encoding="utf-8") as file:
    jobs = json.load(file)

print("CareerLens AI - Job Matching Engine")
print("-" * 45)
print("Total jobs loaded:", len(jobs))

if jobs:
    print("\nFirst job details:")
    print("Title:", jobs[0].get("title"))
    print("Company:", jobs[0].get("company"))
    print("Location:", jobs[0].get("location"))


# Prepare searchable text for each job.
job_texts = []
for job in jobs:
    title = job.get("title", "")
    description = job.get("description", "")
    job_function = job.get("job_function", "")
    industry = job.get("industry", "")

    combined_job_text = " ".join(
        [
            str(title or ""),
            str(description or ""),
            str(job_function or ""),
            str(industry or ""),
        ]
    )
    job_texts.append(combined_job_text)

print("\nJob descriptions prepared successfully.")
print("Total searchable job descriptions:", len(job_texts))


# Convert job descriptions into TF-IDF vectors.
if job_texts:
    vectorizer = TfidfVectorizer(
        stop_words="english",
        max_features=10000,
        ngram_range=(1, 2),
        sublinear_tf=True,
    )
    job_vectors = vectorizer.fit_transform(job_texts)
else:
    vectorizer = None
    job_vectors = None

print("\nTF-IDF vectorization completed.")
print("Job vector shape:", job_vectors.shape if job_vectors is not None else (0, 0))


# Load the CareerLens AI skills dictionary.
with open(SKILLS_PATH, "r", encoding="utf-8") as file:
    skills_dictionary = json.load(file)


# Create a flat list of canonical skill names.
all_skills = []
for category, skills in skills_dictionary.items():
    for skill in skills:
        all_skills.append(skill["name"])


# Extract skills from any text.
def extract_skills_from_text(text):
    text_lower = str(text or "").lower()
    extracted = []

    for category, skills in skills_dictionary.items():
        for skill in skills:
            skill_name = skill["name"]
            aliases = [skill_name] + skill.get("aliases", [])

            for alias in aliases:
                alias_lower = str(alias).lower().strip()

                # Ignore ambiguous short aliases.
                if alias_lower in {"c", "r", "ai", "go", "cv", "dl", "ml"}:
                    continue

                pattern = r"(?<!\w)" + re.escape(alias_lower) + r"(?!\w)"
                if re.search(pattern, text_lower):
                    extracted.append(skill_name)
                    break

    return sorted(set(extracted))


print("\nSkills dictionary loaded successfully.")
print("Total canonical skills:", len(all_skills))


# Calculate matching and missing skills.
def calculate_skill_coverage(resume_text, job_text):
    resume_skills = set(extract_skills_from_text(resume_text))
    required_skills = set(extract_skills_from_text(job_text))

    matching_skills = resume_skills.intersection(required_skills)
    missing_skills = required_skills.difference(resume_skills)

    if required_skills:
        coverage = (len(matching_skills) / len(required_skills)) * 100
    else:
        coverage = 0.0

    return {
        "resume_skills": sorted(resume_skills),
        "required_skills": sorted(required_skills),
        "matching_skills": sorted(matching_skills),
        "missing_skills": sorted(missing_skills),
        "skill_coverage": round(coverage, 2),
    }


print("\nSkill coverage calculation function created successfully.")


# Calculate overall job compatibility.
def calculate_compatibility(resume_text, job_index, similarity_score=None):
    job_text = job_texts[job_index]

    if similarity_score is None:
        similarity_score = calculate_similarity(resume_text)[job_index]

    text_similarity = float(similarity_score) * 100
    skill_results = calculate_skill_coverage(resume_text, job_text)
    skill_coverage = skill_results["skill_coverage"]

    # Compatibility formula: 70% skill coverage + 30% text similarity.
    compatibility_score = 0.7 * skill_coverage + 0.3 * text_similarity

    return {
        "text_similarity": round(float(text_similarity), 2),
        "skill_coverage": skill_coverage,
        "compatibility_score": round(float(compatibility_score), 2),
        "matching_skills": skill_results["matching_skills"],
        "missing_skills": skill_results["missing_skills"],
        "required_skills": skill_results["required_skills"],
    }


def calculate_similarity(resume_text):
    if vectorizer is None or job_vectors is None:
        return []
    resume_vector = vectorizer.transform([resume_text])
    return cosine_similarity(resume_vector, job_vectors)[0]


print("\nCompatibility scoring function created successfully.")


# Skill learning recommendations.
skill_learning_resources = {
    "Python": "Learn Python fundamentals, data structures and OOP.",
    "Java": "Study Java fundamentals, OOP and collections.",
    "SQL": "Practice SQL queries, joins and database operations.",
    "Django": "Learn Django fundamentals and REST API development.",
    "Flask": "Learn Flask routing, APIs and backend development.",
    "React": "Study React components, hooks and state management.",
    "JavaScript": "Practice JavaScript fundamentals and ES6 features.",
    "Machine Learning": "Study supervised learning, model training and evaluation.",
    "Deep Learning": "Learn neural networks and deep learning frameworks.",
    "TensorFlow": "Practice building and training models with TensorFlow.",
    "Scikit-learn": "Learn preprocessing, model selection and evaluation.",
    "Pandas": "Practice data cleaning and manipulation using Pandas.",
    "NumPy": "Study numerical computing and array operations.",
    "Statistics": "Learn descriptive statistics and probability.",
    "Data Analysis": "Practice exploratory data analysis.",
    "Docker": "Learn containerization and Docker workflows.",
    "Kubernetes": "Study container orchestration.",
    "AWS": "Learn cloud fundamentals and core AWS services.",
    "Git": "Practice version control, branching and collaboration.",
    "Algorithms": "Study searching, sorting and algorithm complexity.",
    "OpenCV": "Learn image processing and computer vision.",
    "Feature Engineering": "Practice feature selection and transformation.",
    "Model Evaluation": "Study accuracy, precision, recall and F1-score.",
    "Microservices": "Learn microservice architecture and API communication.",
    "Agile": "Study Agile principles, Scrum and sprint management.",
}


def generate_skill_recommendations(missing_skills):
    recommendations = []
    for skill in missing_skills:
        recommendation = skill_learning_resources.get(
            skill,
            f"Explore the fundamentals and practical applications of {skill}.",
        )
        recommendations.append(
            {"skill": skill, "recommendation": recommendation}
        )
    return recommendations


print("\nSkill learning recommendation function created successfully.")


def _normalise_key(value):
    """Create a case-insensitive key for duplicate detection."""
    return re.sub(r"\s+", " ", str(value or "").strip().lower())


def _job_identity(job_result):
    """
    Treat records with the same title and company as the same recommendation.
    Location is deliberately not included, so the same company/title is not
    repeated just because the dataset contains multiple location variants.
    """
    return (
        _normalise_key(job_result.get("job_title")),
        _normalise_key(job_result.get("company")),
    )


# Recommend the best matching jobs, with duplicate filtering and company variety.
def recommend_jobs(resume_text, top_n=5):
    if not jobs or top_n <= 0:
        return []

    similarity_scores = calculate_similarity(resume_text)
    recommendations = []

    for index, job in enumerate(jobs):
        scores = calculate_compatibility(
            resume_text,
            index,
            similarity_score=similarity_scores[index],
        )

        recommendations.append(
            {
                "job_title": job.get("title", "Unknown"),
                "company": job.get("company", "Unknown"),
                "location": job.get("location", "Unknown"),
                "compatibility_score": scores["compatibility_score"],
                "text_similarity": scores["text_similarity"],
                "skill_coverage": scores["skill_coverage"],
                "matching_skills": scores["matching_skills"],
                "missing_skills": scores["missing_skills"],
                "learning_recommendations": generate_skill_recommendations(
                    scores["missing_skills"]
                ),
            }
        )

    # Highest compatibility scores are considered first.
    recommendations.sort(
        key=lambda item: item["compatibility_score"],
        reverse=True,
    )

    # Pass 1: choose the best result from each company, avoiding repeated
    # title/company pairs. This gives the shortlist more company variety.
    selected = []
    selected_identities = set()
    selected_companies = set()
    deferred = []

    for item in recommendations:
        identity = _job_identity(item)
        company = _normalise_key(item.get("company"))

        if identity in selected_identities:
            continue

        if company not in selected_companies:
            selected.append(item)
            selected_identities.add(identity)
            selected_companies.add(company)
            if len(selected) >= top_n:
                return selected

        else:
            deferred.append(item)

    # Pass 2: if there were not enough different companies, fill the remaining
    # slots with the next-highest unique title/company combinations.
    for item in deferred:
        identity = _job_identity(item)
        if identity in selected_identities:
            continue

        selected.append(item)
        selected_identities.add(identity)
        if len(selected) >= top_n:
            break

    return selected


print("\nJob recommendation function created successfully.")


# Test the complete job matching system.
if __name__ == "__main__":
    sample_resume = """
    Python Java Machine Learning Data Science
    TensorFlow Scikit-learn Pandas NumPy
    Deep Learning NLP Data Analysis
    Built machine learning projects using Python.
    Developed predictive models and analyzed datasets.
    """

    print("\n" + "=" * 55)
    print("CAREERLENS AI - TOP 5 JOB RECOMMENDATIONS")
    print("=" * 55)

    results = recommend_jobs(sample_resume, top_n=5)

    for rank, result in enumerate(results, start=1):
        print(f"\n{rank}. {result['job_title']}")
        print("Company:", result["company"])
        print("Location:", result["location"])
        print("Compatibility:", f"{result['compatibility_score']}%")
        print("Text Similarity:", f"{result['text_similarity']}%")
        print("Skill Coverage:", f"{result['skill_coverage']}%")
        print("Matching Skills:", result["matching_skills"])
        print("Missing Skills:", result["missing_skills"])
        print("Learning Recommendations:")

        for item in result["learning_recommendations"]:
            print(f"- {item['skill']}: {item['recommendation']}")

        print("-" * 55)
