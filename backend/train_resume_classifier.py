
import pandas as pd
import joblib

from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# Project paths
train_path = Path("data/processed/model_train.csv")
test_path = Path("data/processed/model_test.csv")

model_dir = Path("backend/models")
model_dir.mkdir(parents=True, exist_ok=True)

# Load datasets
train_df = pd.read_csv(train_path)
test_df = pd.read_csv(test_path)

X_train = train_df["combined_text"].astype(str)
y_train = train_df["category"]

X_test = test_df["combined_text"].astype(str)
y_test = test_df["category"]

print("Datasets loaded successfully.")
print("Training records:", len(X_train))
print("Testing records:", len(X_test))

# Convert text into TF-IDF features
vectorizer = TfidfVectorizer(
    stop_words="english",
    max_features=10000,
    ngram_range=(1, 2),
    sublinear_tf=True
)

X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

print("\nTF-IDF transformation completed.")
print("Training feature shape:", X_train_tfidf.shape)
print("Testing feature shape:", X_test_tfidf.shape)

# Train Logistic Regression classifier
model = LogisticRegression(
    max_iter=2000,
    class_weight="balanced",
    random_state=42
)

model.fit(X_train_tfidf, y_train)

print("\nModel training completed.")

# Evaluate model on unseen test data
y_pred = model.predict(X_test_tfidf)

accuracy = accuracy_score(y_test, y_pred)

print("\n========== MODEL EVALUATION ==========")
print(f"Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:")
print(classification_report(y_test, y_pred, zero_division=0))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

# Save model and vectorizer
joblib.dump(model, model_dir / "resume_classifier.pkl")
joblib.dump(vectorizer, model_dir / "tfidf_vectorizer.pkl")

print("\nModel and vectorizer saved successfully!")
print("Location:", model_dir)
