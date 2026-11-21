
import json
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent

INPUT_FILE = PROJECT_ROOT / "data" / "raw" / "scraped_jobs.json"
OUTPUT_FILE = PROJECT_ROOT / "data" / "processed" / "it_jobs_filtered.json"

with open(INPUT_FILE, "r", encoding="utf-8") as file:
    jobs = json.load(file)

selected_jobs = []

for job in jobs:
    title = (job.get("title") or "").lower()
    seniority = (job.get("seniority_level") or "").lower()
    description = (job.get("description") or "").lower()

    relevant_role = any(word in title for word in [
        "software engineer",
        "software developer",
        "python developer",
        "java developer",
        "frontend",
        "front-end",
        "backend",
        "back-end",
        "full stack",
        "fullstack",
        "data analyst",
        "data scientist",
        "machine learning",
        "sdet",
        "test engineer"
    ])

    entry_level = any(word in seniority for word in [
        "entry level",
        "internship",
        "associate"
    ]) or any(word in description for word in [
        "fresher",
        "new graduate",
        "recent graduate",
        "0-1 years",
        "0 to 1 year"
    ])

    if relevant_role and entry_level and description.strip():
        selected_jobs.append(job)

OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

with open(OUTPUT_FILE, "w", encoding="utf-8") as file:
    json.dump(selected_jobs, file, indent=4, ensure_ascii=False)

print("Total original jobs:", len(jobs))
print("Filtered IT entry-level jobs:", len(selected_jobs))
print("Saved to:", OUTPUT_FILE)

print("\nSelected job titles:")
for job in selected_jobs:
    print("-", job.get("title"), "|", job.get("company"))
