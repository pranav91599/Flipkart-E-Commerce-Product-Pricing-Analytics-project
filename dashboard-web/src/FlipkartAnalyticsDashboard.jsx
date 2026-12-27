import React, { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  Search,
  RotateCcw,
  Package,
  Tag,
  TrendingDown,
  Percent,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  Filter,
  Sparkles,
  Check,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';

// Base category distribution matching the Power BI dashboard
const CATEGORY_STATS = [
  { name: 'Clothing', count: 4800, avgRetail: 1850, avgDiscounted: 995, avgDiscount: 46.2 },
  { name: 'Jewellery', count: 2850, avgRetail: 2150, avgDiscounted: 780, avgDiscount: 63.7 },
  { name: 'Footwear', count: 1100, avgRetail: 2490, avgDiscounted: 1520, avgDiscount: 39.0 },
  { name: 'Automotive', count: 950, avgRetail: 3120, avgDiscounted: 2180, avgDiscount: 30.1 },
  { name: 'Home Decor & Festive Needs', count: 700, avgRetail: 1640, avgDiscounted: 920, avgDiscount: 43.9 },
  { name: 'Beauty and Personal Care', count: 680, avgRetail: 980, avgDiscounted: 650, avgDiscount: 33.7 },
  { name: 'Home Furnishing', count: 580, avgRetail: 2790, avgDiscounted: 1610, avgDiscount: 42.3 },
  { name: 'Watches', count: 520, avgRetail: 3650, avgDiscounted: 2290, avgDiscount: 37.3 },
  { name: 'Mobiles & Accessories', count: 490, avgRetail: 4950, avgDiscounted: 3680, avgDiscount: 25.7 },
  { name: 'Computers', count: 470, avgRetail: 7190, avgDiscounted: 4320, avgDiscount: 39.9 },
];

// Additional categories for the slicer list
const ALL_CATEGORIES = [
  'All Categories',
  'Automotive',
  'Baby Care',
  'Beauty and Personal Care',
  'Clothing',
  'Computers',
  'Footwear',
  'Home Decor & Festive Needs',
  'Home Furnishing',
  'Jewellery',
  'Kitchen & Dining',
  'Mobiles & Accessories',
  'Pens & Stationery',
  'Tools & Hardware',
  'Watches',
];

// Top brands by average discount percentage
const TOP_BRANDS_DISCOUNT = [
  { brand: 'Bling', avgDiscount: 94.5, category: 'Jewellery' },
  { brand: 'Instella', avgDiscount: 92.1, category: 'Jewellery' },
  { brand: 'Bond Beatz', avgDiscount: 91.8, category: 'Clothing' },
  { brand: 'KazamaKraft', avgDiscount: 90.9, category: 'Home Decor & Festive Needs' },
  { brand: 'CUBA', avgDiscount: 90.2, category: 'Clothing' },
  { brand: 'SDZ', avgDiscount: 89.8, category: 'Jewellery' },
  { brand: 'Kaizer Jewelry', avgDiscount: 89.5, category: 'Jewellery' },
  { brand: 'Fash Blush', avgDiscount: 89.0, category: 'Jewellery' },
  { brand: 'FashBlush', avgDiscount: 88.4, category: 'Jewellery' },
  { brand: 'Remix', avgDiscount: 88.0, category: 'Clothing' },
];

// Realistic product dataset including exact sample rows + rich category coverage
const INITIAL_PRODUCTS = [
  { id: 1, name: 'Zyxel VMG1312-B10A VDSL2 Wireless N VDSL2 4-port Gateway with USB', brand: 'Zyxel', category: 'Computers', retailPrice: 7192, discountedPrice: 5700 },
  { id: 2, name: 'Zyxel PLA4231 500 Mbps Powerline Wireless N Extender (Single Pack)', brand: 'Zyxel', category: 'Computers', retailPrice: 8646, discountedPrice: 4800 },
  { id: 3, name: 'Zyxel PLA-4205', brand: 'Zyxel', category: 'Computers', retailPrice: 10999, discountedPrice: 8100 },
  { id: 4, name: 'Zyxel p-661h-d1', brand: 'Zyxel', category: 'Computers', retailPrice: 5999, discountedPrice: 4042 },
  { id: 5, name: 'Zyxel NWA1100N 802.11 b/g/n PoE Access Point', brand: 'Zyxel', category: 'Computers', retailPrice: 13617, discountedPrice: 5250 },
  { id: 6, name: 'Zyxel NBG 6503 Simultaneous Dual-Band Wireless AC750', brand: 'Zyxel', category: 'Computers', retailPrice: 9030, discountedPrice: 3000 },
  { id: 7, name: 'Zyxel Amg1312-T10b Wireless N Adsl2 4-Port Gateway with Usb', brand: 'Zyxel', category: 'Computers', retailPrice: 3570, discountedPrice: 1700 },
  { id: 8, name: 'Zyxel Amg1312-T10b', brand: 'Zyxel', category: 'Computers', retailPrice: 3990, discountedPrice: 1850 },
  { id: 9, name: 'Zyxel 3D 1440 - 3G Data Card', brand: 'Zyxel', category: 'Computers', retailPrice: 1699, discountedPrice: 950 },
  { id: 10, name: 'Zyaden Oval Sunglasses', brand: 'Zyaden', category: 'Clothing', retailPrice: 1549, discountedPrice: 618 },
  { id: 11, name: 'Zwart Hexapac-FG 25 L Backpack', brand: 'Unknown', category: 'Clothing', retailPrice: 1400, discountedPrice: 575 },
  { id: 12, name: 'Zwart GURNER 25 L Medium Laptop Backpack', brand: 'Unknown', category: 'Clothing', retailPrice: 1200, discountedPrice: 492 },
  { id: 13, name: 'Bling Alloy Gold-plated Jewellery Set', brand: 'Bling', category: 'Jewellery', retailPrice: 3999, discountedPrice: 220 },
  { id: 14, name: 'Kaizer Jewelry Brass Crystal Drop Earrings', brand: 'Kaizer Jewelry', category: 'Jewellery', retailPrice: 2499, discountedPrice: 262 },
  { id: 15, name: 'Instella Cubic Zirconia Silver Plated Ring', brand: 'Instella', category: 'Jewellery', retailPrice: 1899, discountedPrice: 150 },
  { id: 16, name: 'Bond Beatz Slim Fit Cotton Graphic T-Shirt', brand: 'Bond Beatz', category: 'Clothing', retailPrice: 1999, discountedPrice: 164 },
  { id: 17, name: 'CUBA Men Solid Casual Denim Shirt', brand: 'CUBA', category: 'Clothing', retailPrice: 2999, discountedPrice: 294 },
  { id: 18, name: 'Remix Women Printed A-Line Dress', brand: 'Remix', category: 'Clothing', retailPrice: 2490, discountedPrice: 299 },
  { id: 19, name: 'Puma Axis Running Sports Shoes for Men', brand: 'Puma', category: 'Footwear', retailPrice: 3999, discountedPrice: 2199 },
  { id: 20, name: 'Nike Revolution 3 Lightweight Training Sneakers', brand: 'Nike', category: 'Footwear', retailPrice: 4495, discountedPrice: 2890 },
  { id: 21, name: 'Bata Comfit Formal Leather Loafers', brand: 'Bata', category: 'Footwear', retailPrice: 1799, discountedPrice: 1199 },
  { id: 22, name: 'Bosch Car Windshield Wiper Blade Set (22 inch)', brand: 'Bosch', category: 'Automotive', retailPrice: 1250, discountedPrice: 875 },
  { id: 23, name: 'AutoFurnish Waterproof Bike Body Cover with Mirror Pockets', brand: 'AutoFurnish', category: 'Automotive', retailPrice: 1999, discountedPrice: 699 },
  { id: 24, name: '3M Car Care Complete Exterior Detailing Kit', brand: '3M', category: 'Automotive', retailPrice: 2890, discountedPrice: 2099 },
  { id: 25, name: 'KazamaKraft Handcrafted Wooden Wall Hanging Showpiece', brand: 'KazamaKraft', category: 'Home Decor & Festive Needs', retailPrice: 2199, discountedPrice: 199 },
  { id: 26, name: 'Tied Ribbons LED String Warm White Curtain Lights', brand: 'Tied Ribbons', category: 'Home Decor & Festive Needs', retailPrice: 1499, discountedPrice: 499 },
  { id: 27, name: 'Lakme Absolute Matte Melt Liquid Lip Color', brand: 'Lakme', category: 'Beauty and Personal Care', retailPrice: 750, discountedPrice: 525 },
  { id: 28, name: 'Philips HP8100/46 Hair Dryer (1000 W, Purple)', brand: 'Philips', category: 'Beauty and Personal Care', retailPrice: 1095, discountedPrice: 749 },
  { id: 29, name: 'Bombay Dyeing 100% Cotton Double Bedsheet with 2 Pillow Covers', brand: 'Bombay Dyeing', category: 'Home Furnishing', retailPrice: 2499, discountedPrice: 1249 },
  { id: 30, name: 'Titan Neo Analog Silver Dial Men Watch', brand: 'Titan', category: 'Watches', retailPrice: 4995, discountedPrice: 3695 },
  { id: 31, name: 'Fastrack Tees Analog Black Dial Unisex Watch', brand: 'Fastrack', category: 'Watches', retailPrice: 1495, discountedPrice: 999 },
  { id: 32, name: 'Anker PowerCore 10000mAh Fast Charging Power Bank', brand: 'Anker', category: 'Mobiles & Accessories', retailPrice: 2999, discountedPrice: 1899 },
  { id: 33, name: 'Spigen Rugged Armor Back Cover Case for Smartphone', brand: 'Spigen', category: 'Mobiles & Accessories', retailPrice: 1299, discountedPrice: 799 },
  { id: 34, name: 'Johnson & Johnson Baby Care Essential Gift Pack', brand: 'Johnson & Johnson', category: 'Baby Care', retailPrice: 899, discountedPrice: 649 },
  { id: 35, name: 'Prestige Omega Deluxe Granite Non-Stick Cookware Set', brand: 'Prestige', category: 'Kitchen & Dining', retailPrice: 3495, discountedPrice: 2199 },
  { id: 36, name: 'Parker Vector Matte Black Roller Ball Pen', brand: 'Parker', category: 'Pens & Stationery', retailPrice: 550, discountedPrice: 399 },
  { id: 37, name: 'Bosch GSB 500W 10mm Impact Drill Tool Kit', brand: 'Bosch', category: 'Tools & Hardware', retailPrice: 4299, discountedPrice: 2999 },
];

// Format currency in Indian Rupee format
const formatINR = (num) => {
  return '₹' + Number(num).toLocaleString('en-IN');
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'retailPrice', direction: 'desc' });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Products enriched with calculated discount %
  const enrichedProducts = useMemo(() => {
    return INITIAL_PRODUCTS.map((p) => {
      const discountAmount = p.retailPrice - p.discountedPrice;
      const discountPercent = ((discountAmount / p.retailPrice) * 100).toFixed(1);
      return {
        ...p,
        discountAmount,
        discountPercent: parseFloat(discountPercent),
      };
    });
  }, []);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return enrichedProducts
      .filter((p) => {
        const matchesCat =
          selectedCategory === 'All Categories' || p.category === selectedCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (!sortConfig.key) return 0;
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
  }, [enrichedProducts, selectedCategory, searchQuery, sortConfig]);

  // Dynamic KPI values based on selection
  const kpiMetrics = useMemo(() => {
    if (selectedCategory === 'All Categories' && !searchQuery.trim()) {
      return {
        activeProducts: '15.97K',
        activeSub: '15,970 cleaned listings',
        avgRetail: '₹2.88K',
        avgRetailSub: '₹2,880 catalog average',
        avgDiscounted: '₹1.90K',
        avgDiscountedSub: '₹1,900 final selling price',
        avgDiscount: '39.58%',
        avgDiscountSub: 'Overall catalog discount',
      };
    }

    const catStat = CATEGORY_STATS.find((c) => c.name === selectedCategory);
    if (catStat && !searchQuery.trim()) {
      return {
        activeProducts: catStat.count.toLocaleString('en-IN'),
        activeSub: `${selectedCategory} listings`,
        avgRetail: `₹${(catStat.avgRetail / 1000).toFixed(2)}K`,
        avgRetailSub: `${formatINR(catStat.avgRetail)} category avg.`,
        avgDiscounted: `₹${(catStat.avgDiscounted / 1000).toFixed(2)}K`,
        avgDiscountedSub: `${formatINR(catStat.avgDiscounted)} selling price`,
        avgDiscount: `${catStat.avgDiscount.toFixed(2)}%`,
        avgDiscountSub: 'Category avg. discount',
      };
    }

    if (filteredProducts.length === 0) {
      return {
        activeProducts: '0',
        activeSub: 'No matching listings',
        avgRetail: '₹0',
        avgRetailSub: '—',
        avgDiscounted: '₹0',
        avgDiscountedSub: '—',
        avgDiscount: '0%',
        avgDiscountSub: '—',
      };
    }

    const avgRet =
      filteredProducts.reduce((sum, p) => sum + p.retailPrice, 0) /
      filteredProducts.length;
    const avgDisc =
      filteredProducts.reduce((sum, p) => sum + p.discountedPrice, 0) /
      filteredProducts.length;
    const avgPct =
      filteredProducts.reduce((sum, p) => sum + p.discountPercent, 0) /
      filteredProducts.length;

    return {
      activeProducts: `${filteredProducts.length} shown`,
      activeSub: 'Filtered sample rows',
      avgRetail: avgRet >= 1000 ? `₹${(avgRet / 1000).toFixed(2)}K` : formatINR(Math.round(avgRet)),
      avgRetailSub: `${formatINR(Math.round(avgRet))} avg. retail`,
      avgDiscounted: avgDisc >= 1000 ? `₹${(avgDisc / 1000).toFixed(2)}K` : formatINR(Math.round(avgDisc)),
      avgDiscountedSub: `${formatINR(Math.round(avgDisc))} avg. price`,
      avgDiscount: `${avgPct.toFixed(1)}%`,
      avgDiscountSub: 'Avg. discount on match',
    };
  }, [selectedCategory, searchQuery, filteredProducts]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  const handleReset = () => {
    setSelectedCategory('All Categories');
    setSearchQuery('');
    setSortConfig({ key: 'retailPrice', direction: 'desc' });
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />;
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#2874F0]" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#2874F0]" />
    );
  };

  const isFiltered = selectedCategory !== 'All Categories' || searchQuery.trim() !== '';

  return (
    <div className="min-h-screen bg-[#F1F3F6] text-gray-900 font-sans flex flex-col">
      {/* Top Flipkart Navbar */}
      <header className="sticky top-0 z-30 bg-[#2874F0] text-white shadow-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Brand Wordmark */}
          <div className="flex items-center justify-between">
            <div
              onClick={handleReset}
              className="cursor-pointer flex flex-col leading-none select-none"
              title="Reset to Overview"
            >
              <span className="text-xl sm:text-2xl font-extrabold italic tracking-tight">
                Flipkart
              </span>
              <span className="text-[11px] italic flex items-center gap-1 mt-0.5">
                <span className="text-white/90">Explore</span>
                <span className="text-[#FFE500] font-bold flex items-center gap-0.5">
                  Plus <Sparkles className="w-2.5 h-2.5 inline fill-[#FFE500]" />
                </span>
                <span className="text-white/60 mx-1">|</span>
                <span className="text-white/90 not-italic font-medium">Analytics Dashboard</span>
              </span>
            </div>

            <button
              onClick={() => setShowMobileFilters((v) => !v)}
              className="md:hidden flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded text-xs font-semibold transition"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Categories
            </button>
          </div>

          {/* Search & Category Controls */}
          <div className="flex flex-1 max-w-3xl items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#2874F0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands (e.g. Zyxel, Bling, Puma)..."
                className="w-full bg-white text-gray-800 placeholder-gray-400 text-sm rounded-sm pl-9 pr-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFE500]"
              />
            </div>

            {/* Category Dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="hidden sm:block bg-white text-gray-800 text-sm font-medium rounded-sm px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFE500] cursor-pointer max-w-[200px]"
            >
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              disabled={!isFiltered}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs sm:text-sm font-semibold whitespace-nowrap transition shadow-sm ${isFiltered
                  ? 'bg-[#FB641B] hover:bg-[#e55a16] text-white cursor-pointer'
                  : 'bg-white/20 text-white/70 cursor-not-allowed'
                }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Active Filter Strip */}
        {isFiltered && (
          <div className="bg-[#1f62d1] border-t border-white/10">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-3.5 h-3.5 text-[#FFE500]" />
                <span>Active Filters:</span>
                {selectedCategory !== 'All Categories' && (
                  <span className="bg-[#FFE500] text-[#2874F0] font-bold px-2 py-0.5 rounded-full">
                    {selectedCategory}
                  </span>
                )}
                {searchQuery.trim() && (
                  <span className="bg-white/20 text-white font-medium px-2 py-0.5 rounded-full">
                    Search: "{searchQuery}"
                  </span>
                )}
              </div>
              <button
                onClick={handleReset}
                className="text-[#FFE500] hover:underline font-semibold"
              >
                Clear All
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Dashboard Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* KPI Cards Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI 1 */}
          <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 flex items-start justify-between hover:shadow-md transition">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Active Products
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {kpiMetrics.activeProducts}
              </h2>
              <p className="text-xs text-gray-500 mt-1">{kpiMetrics.activeSub}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#2874F0]/10 text-[#2874F0]">
              <Package className="w-6 h-6" />
            </div>
          </div>

          {/* KPI 2 */}
          <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 flex items-start justify-between hover:shadow-md transition">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Avg. Retail Price
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {kpiMetrics.avgRetail}
              </h2>
              <p className="text-xs text-gray-500 mt-1">{kpiMetrics.avgRetailSub}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FFE500]/25 text-amber-700">
              <Tag className="w-6 h-6" />
            </div>
          </div>

          {/* KPI 3 */}
          <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 flex items-start justify-between hover:shadow-md transition">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Avg. Discounted Price
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2874F0] mt-1">
                {kpiMetrics.avgDiscounted}
              </h2>
              <p className="text-xs text-gray-500 mt-1">{kpiMetrics.avgDiscountedSub}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FB641B]/10 text-[#FB641B]">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>

          {/* KPI 4 */}
          <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 flex items-start justify-between hover:shadow-md transition">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Avg. Discount
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">
                {kpiMetrics.avgDiscount}
              </h2>
              <p className="text-xs text-emerald-600/80 font-medium mt-1">
                {kpiMetrics.avgDiscountSub}
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
              <Percent className="w-6 h-6" />
            </div>
          </div>
        </section>

        {/* Interactive Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Horizontal Bar Chart: Top 10 Categories */}
          <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 sm:p-5 flex flex-col">
            <div className="flex items-start justify-between mb-3 gap-2">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Top 10 Categories by Product Count
                </h3>
                <p className="text-xs text-gray-500">
                  Click any bar to cross-filter the dashboard by category
                </p>
              </div>
              {selectedCategory !== 'All Categories' && (
                <button
                  onClick={() => setSelectedCategory('All Categories')}
                  className="text-xs font-semibold text-[#2874F0] hover:underline whitespace-nowrap"
                >
                  Show All
                </button>
              )}
            </div>

            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={CATEGORY_STATS}
                  layout="vertical"
                  margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    axisLine={{ stroke: '#D1D5DB' }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={145}
                    tick={{ fontSize: 11, fill: '#374151', fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#F1F3F6' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E5E7EB',
                      borderRadius: '6px',
                      fontSize: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    }}
                    formatter={(value) => [`${value.toLocaleString('en-IN')} listings`, 'Products']}
                  />
                  <Bar
                    dataKey="count"
                    radius={[0, 4, 4, 0]}
                    barSize={18}
                    className="cursor-pointer"
                    onClick={(data) => {
                      if (data && data.name) {
                        setSelectedCategory((prev) =>
                          prev === data.name ? 'All Categories' : data.name
                        );
                      }
                    }}
                  >
                    {CATEGORY_STATS.map((entry) => {
                      const isSelected = selectedCategory === entry.name;
                      const isDimmed =
                        selectedCategory !== 'All Categories' && !isSelected;
                      return (
                        <Cell
                          key={entry.name}
                          fill={isSelected ? '#FB641B' : '#2874F0'}
                          fillOpacity={isDimmed ? 0.35 : 1}
                        />
                      );
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Vertical Column Chart: Top Brands by Avg Discount % */}
          <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 sm:p-5 flex flex-col">
            <div className="mb-3">
              <h3 className="text-base font-bold text-gray-900">
                Top Brands by Avg. Discount (%)
              </h3>
              <p className="text-xs text-gray-500">
                Highest discounting brands across the Flipkart catalog
              </p>
            </div>

            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={TOP_BRANDS_DISCOUNT}
                  margin={{ top: 10, right: 16, left: 0, bottom: 38 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis
                    dataKey="brand"
                    angle={-32}
                    textAnchor="end"
                    interval={0}
                    tick={{ fontSize: 11, fill: '#374151', fontWeight: 500 }}
                    axisLine={{ stroke: '#D1D5DB' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[80, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#F1F3F6' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E5E7EB',
                      borderRadius: '6px',
                      fontSize: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    }}
                    formatter={(value) => [`${value}%`, 'Avg. Discount']}
                  />
                  <Bar
                    dataKey="avgDiscount"
                    radius={[4, 4, 0, 0]}
                    barSize={26}
                  >
                    {TOP_BRANDS_DISCOUNT.map((entry, idx) => (
                      <Cell
                        key={entry.brand}
                        fill={idx === 0 ? '#FB641B' : idx < 3 ? '#2874F0' : '#3E87F5'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Slicer Sidebar + Product Details Table Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Category Slicer Sidebar */}
          <aside
            className={`lg:col-span-3 bg-white rounded-md shadow-sm border border-gray-100 p-4 ${showMobileFilters ? 'block' : 'hidden lg:block'
              }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#2874F0]" />
                <h3 className="text-sm font-bold text-gray-900">Primary Category</h3>
              </div>
              {selectedCategory !== 'All Categories' && (
                <button
                  onClick={() => setSelectedCategory('All Categories')}
                  className="text-xs font-semibold text-[#2874F0] hover:underline"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
              {ALL_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowMobileFilters(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded text-left text-xs sm:text-sm transition ${active
                        ? 'bg-[#2874F0]/10 text-[#2874F0] font-bold'
                        : 'text-gray-700 hover:bg-gray-50 font-medium'
                      }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 transition ${active
                            ? 'bg-[#2874F0] border-[#2874F0] text-white'
                            : 'border-gray-300 bg-white'
                          }`}
                      >
                        {active && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className="truncate">{category}</span>
                    </span>
                    {active && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Filterable & Sortable Product Details Table */}
          <div className="lg:col-span-9 bg-white rounded-md shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-gray-900">Product Details</h3>
                <p className="text-xs text-gray-500">
                  Showing <span className="font-bold text-gray-800">{filteredProducts.length}</span> sample products
                  {selectedCategory !== 'All Categories' && (
                    <>
                      {' '}in <span className="font-semibold text-[#2874F0]">{selectedCategory}</span>
                    </>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>Click column headers to sort</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-600 uppercase tracking-wider">
                    <th className="py-3 px-4">Product Name</th>
                    <th className="py-3 px-3 whitespace-nowrap">Brand</th>
                    <th className="py-3 px-3 whitespace-nowrap hidden md:table-cell">Category</th>
                    <th
                      onClick={() => handleSort('retailPrice')}
                      className="py-3 px-3 text-right whitespace-nowrap cursor-pointer hover:text-[#2874F0] select-none"
                    >
                      <span className="inline-flex items-center justify-end gap-1">
                        Retail Price {renderSortIcon('retailPrice')}
                      </span>
                    </th>
                    <th
                      onClick={() => handleSort('discountedPrice')}
                      className="py-3 px-3 text-right whitespace-nowrap cursor-pointer hover:text-[#2874F0] select-none"
                    >
                      <span className="inline-flex items-center justify-end gap-1">
                        Discounted Price {renderSortIcon('discountedPrice')}
                      </span>
                    </th>
                    <th
                      onClick={() => handleSort('discountPercent')}
                      className="py-3 px-4 text-right whitespace-nowrap cursor-pointer hover:text-[#2874F0] select-none"
                    >
                      <span className="inline-flex items-center justify-end gap-1">
                        Discount % {renderSortIcon('discountPercent')}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => {
                      const highDiscount = product.discountPercent >= 50;
                      return (
                        <tr
                          key={product.id}
                          className="hover:bg-[#2874F0]/[0.03] transition"
                        >
                          <td className="py-3 px-4 font-medium text-gray-800 max-w-xs sm:max-w-md">
                            {product.name}
                          </td>
                          <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                            {product.brand}
                          </td>
                          <td className="py-3 px-3 hidden md:table-cell whitespace-nowrap">
                            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-2 py-0.5 rounded">
                              {product.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right text-gray-500 line-through whitespace-nowrap">
                            {formatINR(product.retailPrice)}
                          </td>
                          <td className="py-3 px-3 text-right font-bold text-gray-900 whitespace-nowrap">
                            {formatINR(product.discountedPrice)}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <span
                              className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${highDiscount
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-blue-50 text-[#2874F0]'
                                }`}
                            >
                              {product.discountPercent}% off
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-10 text-center text-gray-500">
                        <p className="font-semibold text-gray-700">No products match your filter.</p>
                        <button
                          onClick={handleReset}
                          className="mt-2 text-xs font-bold text-[#2874F0] hover:underline"
                        >
                          Reset Filters
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#172337] text-gray-300 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>
            <span className="font-bold text-white">Flipkart E-Commerce Product &amp; Pricing Analytics</span>{' '}
            • Built with Python, MySQL, Power BI &amp; React
          </p>
          <a
            href="https://github.com/pranav91599/Flipkart-E-Commerce-Product-Pricing-Analytics-project"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#FFE500] hover:underline font-semibold"
          >
            View GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}