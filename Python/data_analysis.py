from pathlib import Path
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Load Dataset
DATA_PATH = Path(__file__).resolve().parent.parent / "Dataset" / "flipkart_com-ecommerce_sample.csv"
df = pd.read_csv(DATA_PATH)

# Dataset Overview
print("DATASET SHAPE")
print(df.shape)

print("\nFIRST 5 RECORDS")
print(df.head())

print("\nCOLUMN INFORMATION")
print(df.info())

print("\nMISSING VALUES")
print(df.isnull().sum())

print("\nSTATISTICAL SUMMARY")
print(df.describe())

print("\nDUPLICATE RECORDS")
print(df.duplicated().sum())