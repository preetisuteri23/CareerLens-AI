
from pathlib import Path
from resume_parser import (
    extract_resume_text,
    clean_resume_text,
    extract_skills
)

sample_folder = Path("data/raw/sample_resumes")

total_resumes = 0
successful_resumes = 0

for file_path in sorted(sample_folder.iterdir()):

    if file_path.suffix.lower() not in [".pdf", ".docx"]:
        continue

    total_resumes += 1

    print("\n" + "=" * 60)
    print(f"RESUME: {file_path.name}")
    print("=" * 60)

    try:
        raw_text = extract_resume_text(file_path)
        cleaned_text = clean_resume_text(raw_text)
        skills = extract_skills(cleaned_text)

        print("Characters extracted:", len(cleaned_text))
        print("\nDetected Skills:")

        for category, skill_list in skills.items():
            print(f"\n{category}:")
            print(", ".join(skill_list))

        print("\nTotal skill categories:", len(skills))

        successful_resumes += 1
        print("\nStatus: SUCCESS")

    except Exception as error:
        print("\nStatus: FAILED")
        print("Error:", error)

print("\n" + "=" * 60)
print("FINAL TEST SUMMARY")
print("=" * 60)
print("Total resumes:", total_resumes)
print("Successfully processed:", successful_resumes)
print("Failed:", total_resumes - successful_resumes)
