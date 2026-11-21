
from resume_parser import extract_skills

test_text = """
I have experience with JS, Py, React.js,
Postgres, sklearn, and Node.js.
"""

skills = extract_skills(test_text)

print("Alias Normalization Test")
print("-" * 40)

for category, skill_list in skills.items():
    print(f"\n{category}:")
    print(", ".join(skill_list))

