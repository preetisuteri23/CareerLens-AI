
import json
from pathlib import Path
from collections import Counter

# Project root is one level above the backend folder
PROJECT_ROOT = Path(__file__).resolve().parent.parent
JOBS_FILE = PROJECT_ROOT / "data" / "raw" / "scraped_jobs.json"

with open(JOBS_FILE, "r", encoding="utf-8") as file:
    jobs = json.load(file)

print("CAREERLENS AI - JOB DATASET INSPECTION")
print("-" * 45)

print("Total job records:", len(jobs))

if jobs:
    print("\nAvailable fields:")
    print(list(jobs[0].keys()))

    print("\nSeniority-level distribution:")
    for level, count in Counter(
        job.get("seniority_level", "Unknown") for job in jobs
    ).most_common():
        print(f"{level}: {count}")

    print("\nRole-family distribution:")
    for role, count in Counter(
        job.get("role_family_hint", "Unknown") for job in jobs
    ).most_common():
        print(f"{role}: {count}")

    print("\nRecords with missing descriptions:",
          sum(not job.get("description") for job in jobs))

    print("\nRecords with missing titles:",
          sum(not job.get("title") for job in jobs))

    print("\nSample job titles:")
    for job in jobs[:10]:
        print("-", job.get("title", "Unknown"))

print("\nInspection completed.")
