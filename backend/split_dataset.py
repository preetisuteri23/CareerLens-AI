
import pandas as pd
from pathlib import Path
from sklearn.model_selection import train_test_split

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data" / "processed"

# Load cleaned training dataset
df = pd.read_csv(DATA_DIR / "train_clean.csv")

# Create an 80:20 stratified split
train_df, test_df = train_test_split(
    df,
    test_size=0.20,
    random_state=42,
    stratify=df["category"]
)

# Save the new datasets
train_df.to_csv(DATA_DIR / "model_train.csv", index=False)
test_df.to_csv(DATA_DIR / "model_test.csv", index=False)

print("===== SPLIT RESULTS =====")
print("Training records:", len(train_df))
print("Testing records:", len(test_df))

print("\nTraining categories:", train_df["category"].nunique())
print("Testing categories:", test_df["category"].nunique())

print("\nTraining category distribution:")
print(train_df["category"].value_counts().sort_index())

print("\nTesting category distribution:")
print(test_df["category"].value_counts().sort_index())

print("\nStratified splitting completed!")
