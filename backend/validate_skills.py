
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FILE = ROOT / "data" / "processed" / "skills_dictionary.json"

with open(FILE, "r", encoding="utf-8") as f:
    skills_data = json.load(f)

total_skills = 0
total_aliases = 0

print("CAREERLENS AI - SKILLS DICTIONARY VALIDATION")
print("-" * 50)

for category, skills in skills_data.items():
    count = len(skills)
    aliases = sum(len(skill["aliases"]) for skill in skills)

    total_skills += count
    total_aliases += aliases

    print(f"{category}: {count} skills")

print("-" * 50)
print("Total categories:", len(skills_data))
print("Total skills:", total_skills)
print("Total aliases:", total_aliases)
print("JSON validation: SUCCESS")

