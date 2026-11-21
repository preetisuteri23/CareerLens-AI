
import json
from pathlib import Path
from collections import Counter

ROOT = Path(__file__).resolve().parent.parent
FILE = ROOT / "data" / "processed" / "it_jobs_filtered.json"

with open(FILE, "r", encoding="utf-8") as f:
    jobs = json.load(f)

print("JOB DATASET QUALITY AUDIT")
print("=" * 40)

print("\nSeniority distribution:")
for key, value in Counter(
    (j.get("seniority_level") or "Unknown")
    for j in jobs
).most_common():
    print(key, ":", value)

print("\nEmployment type distribution:")
for key, value in Counter(
    (j.get("employment_type") or "Unknown")
    for j in jobs
).most_common():
    print(key, ":", value)

print("\nRepeated job IDs:")
ids = [j.get("id") for j in jobs]
for key, value in Counter(ids).items():
    if value > 1:
        print(key, ":", value)

print("\nRecords with missing descriptions:",
      sum(not j.get("description") for j in jobs))

print("\nRecords with missing URLs:",
      sum(not j.get("url") for j in jobs))

print("\nAudit completed.")

