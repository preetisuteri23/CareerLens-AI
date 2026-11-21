
import json
from pathlib import Path
from collections import Counter

ROOT = Path(__file__).resolve().parent.parent

INPUT = ROOT / "data" / "processed" / "it_jobs_classified.json"
OUTPUT = ROOT / "data" / "processed" / "it_jobs_classified.json"

with open(INPUT, "r", encoding="utf-8") as f:
    jobs = json.load(f)

for job in jobs:
    if job.get("id") == "linkedin_4399214391":
        job["experience_category"] = "Fresher / Entry-level"
        job["review_note"] = (
            "Explicit 0-2 years experience requirement; "
            "seniority and employment metadata conflict."
        )

    elif job.get("id") == "linkedin_4407802473":
        job["review_note"] = (
            "Internship seniority conflicts with full-time employment; "
            "experience requirement is not specified."
        )

with open(OUTPUT, "w", encoding="utf-8") as f:
    json.dump(jobs, f, indent=4, ensure_ascii=False)

counts = Counter(job["experience_category"] for job in jobs)

print("FINAL EXPERIENCE CLASSIFICATION")
print("-" * 40)

for category, count in counts.items():
    print(f"{category}: {count}")

print("\nTotal jobs:", len(jobs))
print("Remaining manual reviews:",
      counts.get("Needs Manual Review", 0))
print("Updated file:", OUTPUT)
