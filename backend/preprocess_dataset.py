
import pandas as pd
import re
from pathlib import Path

# Project directories
BASE_DIR = Path(__file__).resolve().parent.parent
RAW_DIR = BASE_DIR / "data" / "raw"
PROCESSED_DIR = BASE_DIR / "data" / "processed"

PROCESSED_DIR.mkdir(parents=True, exist_ok=True)


def clean_text(value):
    """Normalize whitespace in text."""
    if pd.isna(value):
        return ""

    value = str(value)
    value = re.sub(r"\s+", " ", value)
    return value.strip()


def prepare_dataset(input_file, output_file):
    df = pd.read_csv(input_file)

    print(f"\nProcessing: {input_file.name}")
    print("Original shape:", df.shape)

    # Clean useful text columns
    text_columns = ["skills", "education", "experience", "text"]

    for column in text_columns:
        df[column] = df[column].apply(clean_text)

    # Normalize category labels
    df["category"] = df["category"].str.strip().str.upper()

    # Combine useful resume information
    df["combined_text"] = (
        df["skills"] + " " +
        df["education"] + " " +
        df["experience"] + " " +
        df["text"]
    ).str.strip()

    # Remove empty resume records
    df = df[df["combined_text"].str.len() > 0].copy()

    # Remove duplicate resume text within this split
    df = df.drop_duplicates(subset=["combined_text"])

    # Keep only fields needed for ML
    cleaned_df = df[["id", "category", "combined_text"]].copy()

    cleaned_df.to_csv(output_file, index=False)

    print("Cleaned shape:", cleaned_df.shape)
    print("Categories:", cleaned_df["category"].nunique())
    print("Saved to:", output_file)


if __name__ == "__main__":
    prepare_dataset(
        RAW_DIR / "train.csv",
        PROCESSED_DIR / "train_clean.csv"
    )

    prepare_dataset(
        RAW_DIR / "eval.csv",
        PROCESSED_DIR / "eval_clean.csv"
    )

    print("\nDataset preprocessing completed!")
