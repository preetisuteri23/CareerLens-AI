
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

INPUT = ROOT / "data" / "processed" / "it_jobs_filtered.json"
OUTPUT = ROOT / "data" / "processed" / "it_jobs_clean.json"

with open(INPUT, "r", encoding="utf-8") as f:
    jobs = json.load(f)

unique_jobs = []
seen_ids = set()

for job in jobs:
    job_id = job.get("id")

    if not job_id:
        continue

    if job_id in seen_ids:
        continue

    seen_ids.add(job_id)
    unique_jobs.append(job)

with open(OUTPUT, "w", encoding="utf-8") as f:
    json.dump(unique_jobs, f, indent=4, ensure_ascii=False)

print("Original filtered records:", len(jobs))
print("Unique job records:", len(unique_jobs))
print("Duplicate records removed:", len(jobs) - len(unique_jobs))
print("Saved to:", OUTPUT)
