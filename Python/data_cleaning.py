import pandas as pd

# 1. Load Dataset (namma ippo Python folder-kulla irukkom, so ../Dataset/ use panrom)
df = pd.read_csv("../Dataset/flipkart_com-ecommerce_sample.csv")

# 2. Missing price rows remove pannuvom
df = df.dropna(subset=['retail_price', 'discounted_price']).copy()

# 3. Missing brand values-a "Unknown" nu fill pannuvom
df['brand'] = df['brand'].fillna('Unknown')

# 4. Main Category extract pannuvom
df['main_category'] = (
    df['product_category_tree']
    .str.strip('[]')
    .str.replace('"', '', regex=False)
    .str.split('>>')
    .str[0]
    .str.strip()
)

# 5. Discount Percentage calculate pannuvom
df['discount_pct'] = (
    (df['retail_price'] - df['discounted_price']) / df['retail_price']
) * 100
df['discount_pct'] = df['discount_pct'].round(2)

# 6. Rating-a numeric-ah maathuvom
df['product_rating_num'] = pd.to_numeric(df['product_rating'], errors='coerce')

# 7. Output check
print("Cleaned Shape:", df.shape)
print("\nTop 10 Categories:")
print(df['main_category'].value_counts().head(10))

print("\nAverage Discount %:", round(df['discount_pct'].mean(), 2), "%")
print("Missing Ratings:", df['product_rating_num'].isnull().sum())

# 8. Save cleaned file
df.to_csv("../Dataset/cleaned_flipkart.csv", index=False)
print("\nSaved successfully: Dataset/cleaned_flipkart.csv")
