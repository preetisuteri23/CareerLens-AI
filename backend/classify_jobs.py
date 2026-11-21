
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

INPUT = ROOT / "data" / "processed" / "it_jobs_clean.json"
OUTPUT = ROOT / "data" / "processed" / "it_jobs_classified.json"

with open(INPUT, "r", encoding="utf-8") as f:
    jobs = json.load(f)


def classify_experience(job):
    title = (job.get("title") or "").lower()
    description = (job.get("description") or "").lower()
    seniority = (job.get("seniority_level") or "").lower()
    employment = (job.get("employment_type") or "").lower()

    if employment == "internship" or "intern" in title:
        return "Internship"

    if any(term in description for term in [
        "5+ years", "5 years of experience",
        "6+ years", "7+ years", "senior engineer",
        "tech lead", "lead developer"
    ]) or "senior" in title or "lead" in title:
        return "Experienced"

    if any(term in description for term in [
        "fresher", "freshers", "0-1 years",
        "0 to 1 year", "new graduate",
        "recent graduate"
    ]):
        return "Fresher / Entry-level"

    if seniority == "entry level":
        return "Fresher / Entry-level"

    if seniority == "associate":
        return "Associate / Junior"

    return "Needs Manual Review"


for job in jobs:
    job["experience_category"] = classify_experience(job)

with open(OUTPUT, "w", encoding="utf-8") as f:
    json.dump(jobs, f, indent=4, ensure_ascii=False)

from collections import Counter

counts = Counter(job["experience_category"] for job in jobs)

print("EXPERIENCE CLASSIFICATION RESULTS")
print("-" * 40)

for category, count in counts.items():
    print(f"{category}: {count}")

print("\nTotal classified jobs:", len(jobs))
print("Saved to:", OUTPUT)
