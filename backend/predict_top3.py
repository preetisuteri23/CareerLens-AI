
import joblib
from pathlib import Path

# Load the saved model and TF-IDF vectorizer
model_path = Path("backend/models/resume_classifier.pkl")
vectorizer_path = Path("backend/models/tfidf_vectorizer.pkl")

model = joblib.load(model_path)
vectorizer = joblib.load(vectorizer_path)

print("CareerLens AI - Resume Job Category Predictor")
print("-" * 50)

# Enter resume text
print("\nPaste your complete resume text below.")
print("When finished, press Enter, then Ctrl+Z and Enter.")

resume_lines = []

while True:
    try:
        line = input()
        resume_lines.append(line)
    except EOFError:
        break

resume_text = "\n".join(resume_lines)

if not resume_text.strip():
    print("Please enter some resume text.")
else:
    # Convert resume text into TF-IDF features
    resume_tfidf = vectorizer.transform([resume_text])

    # Get prediction scores for all categories
    probabilities = model.predict_proba(resume_tfidf)[0]

    # Get indices of the three highest scores
    top_indices = probabilities.argsort()[-3:][::-1]

    print("\nTop 3 Predicted Job Categories:")
    print("-" * 50)

    for rank, index in enumerate(top_indices, start=1):
        category = model.classes_[index]
        score = probabilities[index] * 100

        print(f"{rank}. {category}: {score:.2f}%")

    print("\nPrediction completed successfully!")
