USE flipkart_analytics;

-- 1. Overall Pricing & Discount Summary
SELECT 
    COUNT(*) AS total_products,
    ROUND(AVG(retail_price), 2) AS avg_retail_price,
    ROUND(AVG(discounted_price), 2) AS avg_discounted_price,
    ROUND(AVG(discount_amount), 2) AS avg_discount_amount,
    ROUND(AVG(discount_percent), 2) AS avg_discount_percent
FROM products
WHERE retail_price IS NOT NULL;

-- 2. Top 10 Categories by Product Count
SELECT 
    primary_category, 
    COUNT(*) AS product_count
FROM products
GROUP BY primary_category
ORDER BY product_count DESC
LIMIT 10;

-- 3. Top 10 Brands with Most Products
SELECT 
    brand, 
    COUNT(*) AS product_count
FROM products
WHERE brand != 'Unknown'
GROUP BY brand
ORDER BY product_count DESC
LIMIT 10;

-- 4. Top 10 Brands with Highest Average Discount % (minimum 10 products)
SELECT 
    brand, 
    COUNT(*) AS product_count,
    ROUND(AVG(discount_percent), 2) AS avg_discount_percent
FROM products
WHERE brand != 'Unknown'
GROUP BY brand
HAVING COUNT(*) >= 10
ORDER BY avg_discount_percent DESC
LIMIT 10;

-- 5. Top 10 Most Expensive Products
SELECT 
    product_name, 
    brand, 
    primary_category, 
    retail_price, 
    discounted_price
FROM products
ORDER BY retail_price DESC
LIMIT 10;