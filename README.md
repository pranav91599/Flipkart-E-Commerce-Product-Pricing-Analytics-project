<!-- Animated Flipkart Waving Header -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:2874F0,55:1a5ad1,100:172337&height=200&section=header&text=Flipkart%20Data%20Analytics&fontSize=44&fontColor=FFFFFF&fontAlignY=38&animation=twinkling&desc=Explore%20Plus%20%E2%9C%A6%20Product%20%26%20Pricing%20Intelligence%20Pipeline&descColor=FFE500&descAlignY=60&descSize=17" width="100%" alt="Flipkart Data Analytics Banner" />
</div>

<!-- Animated Typing Ticker -->
<div align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=19&duration=3000&pause=900&color=2874F0&background=FFE50000&center=true&vCenter=true&width=780&lines=%F0%9F%9B%92+Flipkart+E-Commerce+Product+%26+Pricing+Analytics+(20K+Dataset);%E2%9A%A1+Python+%E2%80%A2+MySQL+%E2%80%A2+Power+BI+%E2%80%A2+React+%2B+Vite+%2B+Tailwind;%F0%9F%93%8A+15.97K+Active+Listings+%7C+Avg.+Discount%3A+39.58%25;%F0%9F%9A%80+Interactive+Web+Dashboard+%2B+Executive+BI+Report" alt="Animated Project Highlights" />
</div>

<br/>

<!-- Stylish Tech Stack Badges -->
<div align="center">
  <img src="https://img.shields.io/badge/Python-2874F0?style=for-the-badge&logo=python&logoColor=FFE500" alt="Python" />
  <img src="https://img.shields.io/badge/Pandas-150458?style=for-the-badge&logo=pandas&logoColor=FFFFFF" alt="Pandas" />
  <img src="https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=FFE500" alt="NumPy" />
  <img src="https://img.shields.io/badge/MySQL-2874F0?style=for-the-badge&logo=mysql&logoColor=FFE500" alt="MySQL" />
  <img src="https://img.shields.io/badge/Power%20BI-FFE500?style=for-the-badge&logo=powerbi&logoColor=2874F0" alt="Power BI" />
  <img src="https://img.shields.io/badge/React-172337?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFE500" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=FFFFFF" alt="Tailwind CSS" />
</div>

<br/>

<!-- Quick Navigation Strip -->
<div align="center">
  <a href="#-key-metrics-snapshot"><img src="https://img.shields.io/badge/KPIs-FB641B?style=flat-square" alt="KPIs" /></a>
  <a href="#-executive-dashboard-preview"><img src="https://img.shields.io/badge/Dashboard-2874F0?style=flat-square" alt="Dashboard" /></a>
  <a href="#-architecture--pipeline"><img src="https://img.shields.io/badge/Pipeline-172337?style=flat-square" alt="Pipeline" /></a>
  <a href="#-sql-analytics-queries"><img src="https://img.shields.io/badge/SQL_Queries-2874F0?style=flat-square" alt="SQL Queries" /></a>
  <a href="#-quick-start"><img src="https://img.shields.io/badge/Quick_Start-FFE500?style=flat-square&logoColor=2874F0" alt="Quick Start" /></a>
</div>

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />
</div>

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
  <img src="PowerBI/dashboard_screenshot.png" alt="Flipkart E-Commerce Product & Pricing Analytics Dashboard" width="95%" />
  <br/>
  <sub><i>Interactive Power BI Executive Dashboard — KPIs, Top Categories, Discount Leaders, Product Table & Category Slicer</i></sub>
</div>

---

## 🌐 Interactive Web Dashboard (`dashboard-web/`)

Beyond Power BI, this repository includes a **Flipkart-themed interactive web dashboard** built with **React + Vite + Tailwind CSS + Recharts + Lucide Icons**:

- 🔵 **Flipkart Navbar** with live search across product names, brands & categories
- 🎛️ **Cross-Filtering Charts** — click any category bar to dynamically filter KPIs and products
- 📊 **Top Brands by Discount (%)** interactive column chart with custom tooltips
- 🗂️ **Category Slicer Sidebar** (responsive desktop panel + mobile toggle)
- 🔃 **Sortable Product Table** with Indian Rupee (`₹`) formatting & high-discount badges

---

## 🔄 Architecture & Pipeline

```mermaid
flowchart LR
    A["📦 Raw CSV<br/>(20K Products)"] --> B["🐍 Python<br/>Cleaning & EDA"]
    B --> C["🗄️ MySQL<br/>flipkart_analytics"]
    C --> D["📊 Power BI<br/>Executive Report"]
    B --> E["⚛️ React + Vite<br/>Web Dashboard"]
```

| Stage | Tooling | Highlights |
| :---: | :--- | :--- |
| **1. Data Prep & EDA** | `Python`, `Pandas`, `NumPy` | Removed null prices, parsed `primary_category` from category trees, engineered `discount_amount` & `discount_percent`. |
| **2. Database & SQL** | `MySQL`, `SQLAlchemy`, `PyMySQL` | Uploaded cleaned dataset into `flipkart_analytics.products` via `upload_to_mysql.py` and ran analytical SQL queries. |
| **3. BI Reporting** | `Power BI Desktop` | Designed 4 KPI cards, Top 10 Categories & Brands visuals, searchable product details table, and interactive category slicer. |
| **4. Web App** | `React`, `Vite`, `Tailwind`, `Recharts` | Built a responsive, browser-based analytics dashboard for instant exploration without Power BI Desktop. |

---

## 🏆 Top Categories & Discount Leaders

<table>
  <tr>
    <td width="50%" valign="top">
      <h3 align="center">📦 Top 10 Categories (by Volume)</h3>
      <ol>
        <li><b>Clothing</b> <i>(highest listing volume)</i></li>
        <li><b>Jewellery</b></li>
        <li><b>Footwear</b></li>
        <li><b>Automotive</b></li>
        <li><b>Home Decor & Festive Needs</b></li>
        <li><b>Beauty and Personal Care</b></li>
        <li><b>Home Furnishing</b></li>
        <li><b>Watches</b></li>
        <li><b>Mobiles & Accessories</b></li>
        <li><b>Computers</b></li>
      </ol>
    </td>
    <td width="50%" valign="top">
      <h3 align="center">🔥 Top Brands (by Avg. Discount %)</h3>
      <ol>
        <li><b>Bling</b></li>
        <li><b>Instella</b></li>
        <li><b>Bond Beatz</b></li>
        <li><b>KazamaKraft</b></li>
        <li><b>CUBA</b></li>
        <li><b>SDZ</b></li>
        <li><b>Kaizer Jewelry</b></li>
        <li><b>Fash Blush</b></li>
        <li><b>FashBlush</b></li>
        <li><b>Remix</b></li>
      </ol>
    </td>
  </tr>
</table>

---

## 🗄️ SQL Analytics Queries

Located in [`SQL/flipkart_queries.sql`](SQL/flipkart_queries.sql) targeting database `flipkart_analytics`, table `products`:

1. **Overall Pricing & Discount Summary** — total products, average retail/discounted price, discount amount & discount %
2. **Top 10 Categories by Product Count** — volume distribution across `primary_category`
3. **Top 10 Brands with Most Products** — excluding `Unknown` brand entries
4. **Top 10 Brands with Highest Avg. Discount %** — filtered to brands with at least 10 products
5. **Top 10 Most Expensive Products** — ranked by `retail_price`

---

## 📂 Repository Structure

```text
Flipkart_Data_Analytics/
├── Dataset/
│   ├── flipkart_com-ecommerce_sample.csv   # Raw dataset
│   └── flipkart_cleaned.csv                # Cleaned dataset
├── Python/
│   ├── data_analysis.py                    # Exploratory data analysis
│   ├── data_cleaning.py                    # Cleaning & feature engineering
│   └── upload_to_mysql.py                  # MySQL loader script
├── SQL/
│   └── flipkart_queries.sql                # 5 core business analysis queries
├── PowerBI/
│   ├── Flipkart_Dashboard.pbix             # Interactive Power BI report
│   └── dashboard_screenshot.png            # Dashboard preview image
├── dashboard-web/                          # Vite + React interactive dashboard
│   ├── src/
│   │   ├── App.jsx
│   │   ├── FlipkartAnalyticsDashboard.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Reports/                                # Exported reports & visuals
└── README.md
```

---

## 🚀 Quick Start

<details>
<summary><b>🐍 1. Run Python Analysis & Cleaning</b></summary>

```powershell
cd Flipkart_Data_Analytics/Python
py data_analysis.py
py data_cleaning.py
```

</details>

<details>
<summary><b>🗄️ 2. Load Data into MySQL & Run Queries</b></summary>

```powershell
# Update your local MySQL credentials before running
cd Flipkart_Data_Analytics/Python
py upload_to_mysql.py
```

Then execute [`SQL/flipkart_queries.sql`](SQL/flipkart_queries.sql) inside MySQL Workbench or the MySQL CLI.

</details>

<details open>
<summary><b>🌐 3. Launch the Interactive React Web Dashboard</b></summary>

```powershell
cd Flipkart_Data_Analytics/dashboard-web
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

</details>

---

## ⭐ Support & Repository

<div align="center">
  <a href="https://github.com/pranav91599/Flipkart-E-Commerce-Product-Pricing-Analytics-project">
    <img src="https://img.shields.io/github/stars/pranav91599/Flipkart-E-Commerce-Product-Pricing-Analytics-project?style=for-the-badge&color=FFE500&labelColor=2874F0" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/pranav91599/Flipkart-E-Commerce-Product-Pricing-Analytics-project/network/members">
    <img src="https://img.shields.io/github/forks/pranav91599/Flipkart-E-Commerce-Product-Pricing-Analytics-project?style=for-the-badge&color=FB641B&labelColor=172337" alt="GitHub Forks" />
  </a>
  <a href="https://github.com/pranav91599">
    <img src="https://img.shields.io/badge/Author-pranav91599-2874F0?style=for-the-badge&logo=github&logoColor=FFE500" alt="Author" />
  </a>
  <br/><br/>
  <sub>If you found this project helpful, consider giving it a ⭐ on GitHub!</sub>
</div>

<!-- Animated Waving Footer -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:172337,50:1a5ad1,100:2874F0&height=110&section=footer&animation=fadeIn" width="100%" alt="Footer Wave" />
</div>
