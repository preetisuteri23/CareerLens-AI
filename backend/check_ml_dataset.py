
import pandas as pd
from pathlib import Path

train_path = Path("data/processed/model_train.csv")
test_path = Path("data/processed/model_test.csv")

train_df = pd.read_csv(train_path)
test_df = pd.read_csv(test_path)

print("TRAINING DATASET")
print("Shape:", train_df.shape)
print("Columns:", train_df.columns.tolist())
print("Categories:", train_df["category"].nunique())

print("\nTESTING DATASET")
print("Shape:", test_df.shape)
print("Columns:", test_df.columns.tolist())
print("Categories:", test_df["category"].nunique())

print("\nMissing values in training data:")
print(train_df.isnull().sum())

print("\nMissing values in testing data:")
print(test_df.isnull().sum())

print("\nTraining dataset preview:")
print(train_df.head(3))
