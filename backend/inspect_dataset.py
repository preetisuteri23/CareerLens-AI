
import pandas as pd
from pathlib import Path

# Dataset paths
DATA_DIR = Path(__file__).parent.parent / "data" / "raw"

train_path = DATA_DIR / "train.csv"
eval_path = DATA_DIR / "eval.csv"

# Load datasets
train_df = pd.read_csv(train_path)
eval_df = pd.read_csv(eval_path)

print("\n===== TRAIN DATASET =====")
print("Shape:", train_df.shape)
print("\nColumns:")
print(train_df.columns.tolist())

print("\nFirst 3 records:")
print(train_df.head(3).to_string())

print("\nMissing values:")
print(train_df.isnull().sum())

print("\nResume categories:")
print(train_df["category"].value_counts())

print("\n===== EVALUATION DATASET =====")
print("Shape:", eval_df.shape)
print("Columns:", eval_df.columns.tolist())
