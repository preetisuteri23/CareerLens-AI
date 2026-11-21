
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FILE = ROOT / "data" / "processed" / "it_jobs_classified.json"

with open(FILE, "r", encoding="utf-8") as f:
    jobs = json.load(f)

print("JOBS REQUIRING MANUAL REVIEW")
print("=" * 45)

for job in jobs:
    if job["experience_category"] == "Needs Manual Review":
        print("\nJob ID:", job.get("id"))
        print("Title:", job.get("title"))
        print("Company:", job.get("company"))
        print("Seniority:", job.get("seniority_level"))
        print("Employment:", job.get("employment_type"))
        print("Description:")
        print((job.get("description") or "")[:1500])
        print("-" * 45)
