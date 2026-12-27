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
  <a href="https://flipkrtanalysisdashboardpranavk.netlify.app/"><img src="https://img.shields.io/badge/Live_Demo-00C7B7?style=flat-square&logo=netlify&logoColor=white" alt="Live Demo" /></a>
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

<div align="center">
  <a href="https://flipkrtanalysisdashboardpranavk.netlify.app/">
    <img src="https://img.shields.io/badge/🚀_Launch_Live_Web_Dashboard-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Launch Live Web Dashboard" />
  </a>
  <br/>
  <sub><b>Live URL:</b> <a href="https://flipkrtanalysisdashboardpranavk.netlify.app/">https://flipkrtanalysisdashboardpranavk.netlify.app/</a></sub>
</div>

<br/>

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
