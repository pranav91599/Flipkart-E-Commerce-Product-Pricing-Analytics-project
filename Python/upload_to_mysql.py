import pandas as pd
from sqlalchemy import create_engine

# 1. Load un cleaned CSV file
df = pd.read_csv("../Dataset/flipkart_cleaned.csv")

# 2. MySQL connection (YOUR_PASSWORD-a un actual MySQL password-ah maathu)
password = "root"
engine = create_engine(f"mysql+pymysql://root:{password}@localhost:3306/flipkart_analytics")

# 3. Direct-ah MySQL-la 'products' table-ah upload pannu
df.to_sql(name='products', con=engine, if_exists='replace', index=False)

print(f"Success! {len(df)} rows uploaded to MySQL table 'products'.")