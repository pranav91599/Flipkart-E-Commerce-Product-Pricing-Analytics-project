<!-- Flipkart Navbar Style Header -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&color=2874F0&height=130&section=header&text=Flipkart%20Data%20Analytics&fontSize=38&fontColor=FFFFFF&animation=fadeIn&fontAlignY=45&desc=Explore%20Plus%20%E2%9C%A6%20Product%20%26%20Pricing%20Intelligence&descColor=FFE500&descAlignY=75&descSize=16" width="100%"/>
</div>

<!-- Flipkart Yellow Sub-Header / Animated Ticker -->
<div align="center" style="background-color: #FFE500; padding: 8px;">
  <img src="https://readme-typing-svg.herokuapp.com?font=Roboto&weight=700&size=18&pause=900&color=2874F0&center=true&vCenter=true&width=720&lines=%F0%9F%9B%92+Flipkart+E-Commerce+Catalog+Analysis+(20%2C000+Products);%E2%9A%A1+Python+%E2%80%A2+MySQL+%E2%80%A2+Power+BI+%E2%80%A2+End-to-End+Pipeline;%F0%9F%93%8A+Avg.+Discount%3A+39.58%25+%7C+15.97K+Active+Listings+Analyzed" alt="Flipkart Ticker" />
</div>

<br/>

<!-- Flipkart Style Category / Tech Strip -->
<div align="center">
  <img src="https://img.shields.io/badge/Python-2874F0?style=for-the-badge&logo=python&logoColor=FFE500" />
  <img src="https://img.shields.io/badge/Pandas-2874F0?style=for-the-badge&logo=pandas&logoColor=FFE500" />
  <img src="https://img.shields.io/badge/NumPy-2874F0?style=for-the-badge&logo=numpy&logoColor=FFE500" />
  <img src="https://img.shields.io/badge/MySQL-2874F0?style=for-the-badge&logo=mysql&logoColor=FFE500" />
  <img src="https://img.shields.io/badge/Power%20BI-FFE500?style=for-the-badge&logo=powerbi&logoColor=2874F0" />
  <img src="https://img.shields.io/badge/GitHub-2874F0?style=for-the-badge&logo=github&logoColor=FFE500" />
</div>

<br/>

<!-- "Deals of the Day" Style KPI Cards -->
## ⚡ Key Metrics Snapshot

<div align="center">

| 🛍️ Active Products | 🏷️ Avg. Retail Price | 💸 Avg. Discounted Price | 🔥 Avg. Discount |
| :---: | :---: | :---: | :---: |
| **`15.97K`** | **`₹2.88K`** | **`₹1.90K`** | **`39.58% Off`** |
| *Cleaned Listings* | *Before Offers* | *Final Selling Price* | *Catalog Average* |

</div>

---

## 🖥️ Executive Dashboard Preview
<div align="center">
  <img src="PowerBI/dashboard_screenshot.png" alt="Flipkart Analytics Dashboard" width="95%" />
</div>

---

## 📦 Top Categories Analyzed
- 👕 **Clothing** *(Highest product volume)*
- 💍 **Jewellery**
- 👟 **Footwear**
- 🚗 **Automotive**
- 🏡 **Home Decor & Festive Needs**

---

## 🛠️ How It Was Built (3-Step Pipeline)

| Step | Tool | What Was Done |
| :---: | :--- | :--- |
| **1** | **Python (`pandas`, `numpy`)** | Cleaned null/missing prices, extracted `primary_category` from nested trees, and engineered `discount_amount` & `discount_percent`. |
| **2** | **MySQL (`flipkart_analytics`)** | Loaded cleaned data into `products` table and executed 5 core business queries (`SQL/flipkart_queries.sql`). |
| **3** | **Power BI Desktop** | Built 4 KPI cards, Top 10 Categories & Brands charts, Product Details table, and an interactive category slicer. |

---

## 📂 Repository Structure
```text
Flipkart_Data_Analytics/
├── Dataset/
│   ├── flipkart_com-ecommerce_sample.csv   # Raw dataset (20,000 rows)
│   └── flipkart_cleaned.csv                # Cleaned dataset
├── Python/
│   └── upload_to_mysql.py                  # MySQL upload script
├── SQL/
│   └── flipkart_queries.sql                # 5 core business analysis queries
└── PowerBI/
    ├── Flipkart_Dashboard.pbix             # Interactive Power BI report
    └── dashboard_screenshot.png            # Dashboard preview
