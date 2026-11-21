
import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data" / "processed"

train = pd.read_csv(DATA_DIR / "train_clean.csv")
eval_data = pd.read_csv(DATA_DIR / "eval_clean.csv")

train_categories = set(train["category"])
eval_categories = set(eval_data["category"])

print("\n===== TRAIN CATEGORY DISTRIBUTION =====")
print(train["category"].value_counts())

print("\n===== EVALUATION CATEGORY DISTRIBUTION =====")
print(eval_data["category"].value_counts())

print("\n===== CATEGORY COMPARISON =====")
print("Training categories:", len(train_categories))
print("Evaluation categories:", len(eval_categories))

print("\nCategories missing from evaluation:")
print(sorted(train_categories - eval_categories))

print("\nCategories not found in training:")
print(sorted(eval_categories - train_categories))

print("\n===== DUPLICATE CHECK =====")
overlap = set(train["combined_text"]) & set(eval_data["combined_text"])
print("Exact text overlap:", len(overlap))
