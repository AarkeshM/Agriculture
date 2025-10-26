import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Bell, 
  UserCircle, 
  Ship, 
  Warehouse, 
  Link2, 
  CreditCard, 
  CloudSun, 
  Bug, 
  Map, 
  ShoppingBag,
  Search,
  CheckCircle,
  Truck,
  Package,
  Factory,
  Store,
  LogOut,
  Menu,     // For mobile menu
  X,        // For mobile menu
  Globe,    // For language
  TrendingUp,   // New Icon
  IndianRupee,  // New Icon
  Info,     // New Icon for clicked chart
  ChevronDown, // For Dropdown
  LifeBuoy,   // For Help
  Settings,   // For Dropdown
  Activity, // New Icon for Volume
  ToggleLeft, // New Icon for Legend
  ToggleRight // New Icon for Legend
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  Line, 
  LineChart as RechartsLineChart, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Brush,        // For zoom
  ReferenceLine, // For Avg Line
  ComposedChart, // For mixing charts
  Area          // For Volume chart
} from 'recharts';

// --- Multilingual Support ---
const translations = {
  en: {
    // Sidebar
    dashboard: 'Dashboard',
    advisories: 'Advisories',
    logistics: 'Logistics',
    marketplace: 'Marketplace',
    traceability: 'Traceability',
    finance: 'Finance',
    needHelp: 'Need Help?',
    contactSupport: 'Contact Support',
    
    // Header
    welcomeBack: 'Welcome back, Farmer!',
    overviewToday: 'Here\'s your overview for today.',
    logout: 'Logout',
    profile: 'My Profile', 
    
    // Stats
    prodYTD: 'Total Production (YTD)',
    marketPrice: 'Market Price (Mustard)',
    warehouseCap: 'Warehouse Capacity',
    activeAdvisories: 'Active Advisories',
    
    // Charts
    priceForecast: 'Price Forecast (Mustard)',
    tradingVolume: 'Trading Volume', // New
    supplyDemand: 'Supply vs. Demand (Projected)',
    supply: 'Supply (MT)',
    demand: 'Demand (MT)',
    clickedOn: 'Clicked on:', 
    avgPrice: 'Avg. Price', 
    toggleSupply: 'Toggle Supply', // New
    toggleDemand: 'Toggle Demand', // New
    
    // Advisories Page
    allAdvisories: 'All Advisories',
    viewAll: 'View All',
    
    // Logistics Page
    shipmentTracking: 'Shipment Tracking',
    warehouseStatus: 'Warehouse Status',
    
    // Marketplace Page
    marketListings: 'Marketplace',
    createListing: '+ Create New Listing',
    buyOrders: 'Buy Orders',
    sellProduce: 'Sell Your Produce',
    product: 'Product',
    quantity: 'Quantity (Quintals)',
    pricePerQtl: 'Price (per Qtl)',
    listedBy: 'Listed By',
    action: 'Action',
    contact: 'Contact',
    
    // Traceability Page
    farmToFork: 'Farm-to-Fork Traceability',
    enterBatchId: 'Enter Batch ID (e.g., BT-10A8C)',
    trace: 'Trace',
    batchNotFound: 'Batch ID not found. Please try "BT-10A8C"',
    timelineForBatch: 'Timeline for Batch:',
    
    // Finance Page
    creditInsurance: 'Credit & Insurance',
    farmCredit: 'Farm Credit',
    farmCreditDesc: 'Apply for fast, low-interest credit based on your platform performance and crop cycle.',
    availCredit: 'Available Credit Limit',
    applyLoan: 'Apply for New Loan',
    cropInsurance: 'Crop Insurance',
    cropInsuranceDesc: 'Protect your yield with parametric insurance linked to real-time weather and pest data.',
    activePolicy: 'Active Policy (Mustard, 10 Hectares)',
    managePolicies: 'Manage Policies',
  },
  ta: {
    // Sidebar
    dashboard: 'கட்டுப்பாட்டு அறை',
    advisories: 'அறிவிப்புகள்',
    logistics: 'தளவாடங்கள்',
    marketplace: 'சந்தை',
    traceability: 'கண்டறியும் தன்மை',
    finance: 'நிதி',
    needHelp: 'உதவி தேவையா?',
    contactSupport: 'ஆதரவைத் தொடர்புகொள்க',

    // Header
    welcomeBack: 'மீண்டும் வருக, விவசாயி!',
    overviewToday: 'இன்றைய கண்ணோட்டம் இங்கே.',
    logout: 'வெளியேறு',
    profile: 'என் சுயவிவரம்', 

    // Stats
    prodYTD: 'மொத்த உற்பத்தி (YTD)',
    marketPrice: 'சந்தை விலை (கடுகு)',
    warehouseCap: 'கிடங்கு திறன்',
    activeAdvisories: 'செயலில் உள்ள அறிவிப்புகள்',

    // Charts
    priceForecast: 'விலை முன்னறிவிப்பு (கடுகு)',
    tradingVolume: 'வர்த்தக அளவு', // New
    supplyDemand: 'வழங்கல் vs. தேவை (மதிப்பீடு)',
    supply: 'வழங்கல் (MT)',
    demand: 'தேவை (MT)',
    clickedOn: 'கிளிக் செய்தது:', 
    avgPrice: 'சராசரி விலை', 
    toggleSupply: 'வழங்கல் மாற்று', // New
    toggleDemand: 'தேவை மாற்று', // New

    // Advisories Page
    allAdvisories: 'அனைத்து அறிவிப்புகள்',
    viewAll: 'அனைத்தையும் காட்டு',

    // Logistics Page
    shipmentTracking: 'சரக்கு கண்காணிப்பு',
    warehouseStatus: 'கிடங்கு நிலை',

    // Marketplace Page
    marketListings: 'சந்தை',
    createListing: '+ புதிய பட்டியலை உருவாக்கவும்',
    buyOrders: 'வாங்குதல் ஆணைகள்',
    sellProduce: 'உங்கள் விளைபொருளை விற்கவும்',
    product: 'பொருள்',
    quantity: 'அளவு ( குவிண்டால்)',
    pricePerQtl: 'விலை (குவிண்டால் ஒன்றுக்கு)',
    listedBy: 'பட்டியலிட்டவர்',
    action: 'செயல்',
    contact: 'தொடர்பு கொள்ள',

    // Traceability Page
    farmToFork: 'பண்ணை முதல் நுகர்வு வரை',
    enterBatchId: 'ப్యాచ్ ஐடியை உள்ளிடவும் (எ.கா., BT-10A8C)',
    trace: 'கண்டறி',
    batchNotFound: 'ப్యాచ్ ஐடி கிடைக்கவில்லை. "BT-10A8C" ஐ முயற்சிக்கவும்',
    timelineForBatch: 'ப్యాచ్ காலவரிசை:',

    // Finance Page
    creditInsurance: 'கடன் மற்றும் காப்பீடு',
    farmCredit: 'வேளாண் கடன்',
    farmCreditDesc: 'உங்கள் செயல்திறன் மற்றும் பயிர் சுழற்சியின் அடிப்படையில் வேகமான, குறைந்த வட்டிக் கடனுக்கு விண்ணப்பிக்கவும்.',
    availCredit: 'கிடைக்கும் கடன் வரம்பு',
    applyLoan: 'புதிய கடனுக்கு விண்ணப்பிக்கவும்',
    cropInsurance: 'பயிர் காப்பீடு',
    cropInsuranceDesc: 'நிகழ்நேர வானிலை மற்றும் பூச்சி தரவுகளுடன் இணைக்கப்பட்ட காப்பீடு மூலம் உங்கள் விளைச்சலைப் பாதுகாக்கவும்.',
    activePolicy: 'செயலில் உள்ள காப்பீடு (கடுகு, 10 ஹெக்டேர்)',
    managePolicies: 'காப்பீடுகளை நிர்வகி',
  }
};


// --- Mock Data ---

const priceForecastData = [
  { name: 'Nov \'25', price: 4800, volume: 1200 },
  { name: 'Dec \'25', price: 4850, volume: 1500 },
  { name: 'Jan \'26', price: 4900, volume: 1400 },
  { name: 'Feb \'26', price: 5100, volume: 1800 },
  { name: 'Mar \'26', price: 5050, volume: 1600 },
  { name: 'Apr \'26', price: 5150, volume: 1900 },
  { name: 'May \'26', price: 5200, volume: 1700 },
  { name: 'Jun \'26', price: 5180, volume: 2100 },
];
// Calculate Average Price
const avgPrice = priceForecastData.reduce((acc, curr) => acc + curr.price, 0) / priceForecastData.length;


const supplyDemandData = [
  { name: 'Q4 \'24', supply: 42.6, demand: 27.8 },
  { name: 'Q1 \'25', supply: 43.5, demand: 28.0 },
  { name: 'Q2 \'25', supply: 44.0, demand: 28.2 },
  { name: 'Q3 \'25', supply: 45.1, demand: 28.5 },
];

const mockAdvisories = (t) => [
  { id: 1, type: 'Weather', icon: CloudSun, title: t.activeAdvisories, area: 'Vidarbha, MH', date: '27 Oct 2025', details: 'Heavy rainfall (60-80mm) expected in the next 48 hours. Postpone harvesting if possible.' },
  { id: 2, type: 'Pest', icon: Bug, title: 'Whitefly Infestation Alert', area: 'Marathwada, MH', date: '26 Oct 2025', details: 'Moderate whitefly presence detected via satellite imagery. Recommend immediate spraying of recommended pesticides.' },
  { id: 3, type: 'Crop', icon: TrendingUp, title: 'Optimal Sowing Window', area: 'All Regions', date: '25 Oct 2025', details: 'The optimal window for Rabi crop (Mustard) sowing is approaching. Ensure seed readiness.' },
];

const mockShipments = [
  { id: 'S-9871', from: 'FPO-Nagpur', to: 'Processor-00A', status: 'In Transit', expected: '28 Oct 2025', icon: Truck },
  { id: 'S-9870', from: 'FPO-Amravati', to: 'Warehouse-03B', status: 'Delivered', expected: '26 Oct 2025', icon: CheckCircle },
  { id: 'S-9869', from: 'FPO-Wardha', to: 'Processor-00B', status: 'Pending Pickup', expected: '27 Oct 2025', icon: Package },
];

const mockWarehouses = [
  { id: 'WH-03B', location: 'Nagpur Hub', capacity: 10000, current: 8200, type: 'Cold Storage' },
  { id: 'WH-04A', location: 'Amravati', capacity: 5000, current: 1500, type: 'Dry Storage' },
  { id: 'WH-02C', location: 'Yavatmal', capacity: 7500, current: 7100, type: 'Dry Storage' },
];

const mockMarketListings = [
  { id: 'L-101', type: 'BUY', product: 'Soybean', quantity: 50, price: 4500, by: 'ABC Processors' },
  { id: 'L-102', type: 'BUY', product: 'Mustard Seed', quantity: 200, price: 5100, by: 'Golden Oils Ltd.' },
  { id: 'L-103', type: 'BUY', product: 'Groundnut', quantity: 100, price: 6200, by: 'Bharat Feeds' },
];

const mockTraceData = {
  'BT-10A8C': [
    { id: 1, name: 'Farmed', icon: Map, location: 'Farm ID: F-102, Wardha', date: '15 Jul 2025', details: 'Farmer: Ramesh Jadhav' },
    { id: 2, name: 'Procured', icon: ShoppingBag, location: 'Wardha FPO', date: '10 Oct 2025', details: 'Batch created. Quality Check: Grade A' },
    { id: 3, name: 'Transport', icon: Truck, location: 'To Nagpur Hub', date: '11 Oct 2025', details: 'Vehicle: MH-12-AB-1234' },
    { id: 4, name: 'Storage', icon: Warehouse, location: 'Nagpur Warehouse WH-03B', date: '12 Oct 2025', details: 'Stored in Silo 4' },
    { id: 5, name: 'Processing', icon: Factory, location: 'Golden Oils Ltd.', date: '25 Oct 2025', details: 'Crushing started for Batch OIL-9B' },
    { id: 6, name: 'Retail', icon: Store, location: 'Distribution Center', date: '27 Oct 2025', details: 'Packaged and shipped to retailers.' },
  ]
};

// --- Reusable Dashboard Components ---

const Sidebar = ({ setPage, currentPage, navigate, t, isMobileMenuOpen, setMobileMenuOpen }) => {
  const navItems = [
    { name: t.dashboard, icon: LayoutDashboard, page: 'dashboard' },
    { name: t.advisories, icon: Bell, page: 'advisories' },
    { name: t.logistics, icon: Ship, page: 'logistics' },
    { name: t.marketplace, icon: ShoppingBag, page: 'marketplace' },
    { name: t.traceability, icon: Link2, page: 'traceability' },
    { name: t.finance, icon: CreditCard, page: 'finance' },
  ];

  return (
    <>
      {/* Mobile Menu Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}
        onClick={() => setMobileMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`fixed z-50 md:z-0 md:static w-64 bg-white border-r border-gray-200 p-5 flex flex-col h-full
                       transition-transform duration-300 ease-in-out
                       ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div 
          className="flex items-center space-x-2 mb-10 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          <span className="font-bold text-xl text-gray-800">Oilseed.AI</span>
        </div>
        <nav className="flex-1">
          <ul>
            {navItems.map((item) => (
              <li key={item.page}>
                <button
                  onClick={() => {
                    setPage(item.page);
                    setMobileMenuOpen(false); // Close menu on navigation
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-sm font-medium mb-2 transition-all
                    ${currentPage === item.page
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        {/* --- UPDATED Help Block --- */}
        <div className="mt-auto">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-full">
                <LifeBuoy className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-800">{t.needHelp}</h4>
                <p className="text-xs text-gray-500 mt-0.5">Contact our support team</p>
              </div>
            </div>
            <button className="w-full mt-3 bg-green-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-green-700 transition-all">
              {t.contactSupport}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// --- UPDATED Header Component (with Profile Dropdown) ---
const Header = ({ 
  handleLogout, 
  t, 
  currentPageTitle, 
  toggleLanguage, 
  lang, 
  setMobileMenuOpen,
  isProfileOpen,
  setProfileOpen,
  profileMenuRef
}) => {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
      <div className="flex items-center">
        {/* Mobile Menu Button */}
        <button 
          className="text-gray-600 hover:text-gray-900 md:hidden mr-4"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{currentPageTitle}</h1>
          <p className="text-sm text-gray-500 hidden sm:block">{t.overviewToday}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4 sm:space-x-6">
        {/* Language Toggle */}
        <button 
          onClick={toggleLanguage}
          className="flex items-center text-gray-500 hover:text-green-700 transition-colors"
          title="Toggle Language"
        >
          <Globe className="w-5 h-5" />
          <span className="ml-2 text-sm font-medium">{lang === 'en' ? 'EN' : 'த'}</span>
        </button>
        
        {/* Notifications */}
        <button className="relative text-gray-500 hover:text-gray-700">
          <Bell className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
        </button>
        
        {/* --- NEW Profile Dropdown --- */}
        <div className="relative" ref={profileMenuRef}>
          <button 
            className="flex items-center space-x-2 text-gray-500 hover:text-gray-900"
            onClick={() => setProfileOpen(!isProfileOpen)}
          >
            <UserCircle className="w-8 h-8 text-gray-400" />
            <div className="text-sm hidden md:block">
              <span className="font-medium text-gray-800">R. Jadeja</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden">
              <a
                href="#"
                className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Settings className="w-4 h-4 text-gray-500" />
                <span>{t.profile}</span>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
                className="flex items-center space-x-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.logout}</span>
              </a>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};


// --- UPDATED StatsCard Component ---
const StatsCard = ({ title, value, change, icon: Icon, iconBgColor, iconTextColor }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        <div className={`p-3 rounded-full ${iconBgColor}`}>
          <Icon className={`w-5 h-5 ${iconTextColor}`} />
        </div>
      </div>
      <div className="mt-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        {change && (
          <span className={`ml-2 text-sm font-medium ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

// --- Custom Tooltip for Charts ---
const CustomTooltip = ({ active, payload, label, t }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold text-sm text-gray-900">{label}</p>
        {payload.map((pld, index) => (
          <div key={index} style={{ color: pld.color }}>
            {pld.name === 'price' && (
              <span className="text-sm">Price: ₹{pld.value.toLocaleString()}</span>
            )}
            {pld.name === 'volume' && ( // Volume key
              <span className="text-sm">Volume: {pld.value.toLocaleString()}</span>
            )}
             {pld.name === t.supply && ( // Ensure translation keys match legend names
              <span className="text-sm">{t.supply}: {pld.value} MT</span>
            )}
            {pld.name === t.demand && ( // Ensure translation keys match legend names
              <span className="text-sm">{t.demand}: {pld.value} MT</span>
            )}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// --- Pulsing Dot for Line Chart ---
const PulsingActiveDot = (props) => {
  const { cx, cy, stroke, payload } = props;
  
  if (!cx || !cy) return null;

  return (
    <g>
      <circle cx={cx} cy={cy} r={10} fill={stroke} fillOpacity={0.1}>
        <animate 
          attributeName="r" 
          from="8" 
          to="20" 
          dur="1.5s" 
          begin="0s" 
          repeatCount="indefinite"
        />
        <animate 
          attributeName="opacity" 
          from="0.3" 
          to="0" 
          dur="1.5s" 
          begin="0s" 
          repeatCount="indefinite"
        />
      </circle>
      <circle cx={cx} cy={cy} r={6} fill={stroke} />
    </g>
  );
};


// --- Page Components ---

// --- UPDATED DashboardPage Component (with new charts) ---
const DashboardPage = ({ setPage, t }) => {
  const [clickedChartData, setClickedChartData] = useState(null);
  const [legendOpacity, setLegendOpacity] = useState({ supply: 1, demand: 1 }); // State for legend

  const handleBarClick = (data) => {
    // data.payload contains the full data object for the clicked bar
    setClickedChartData(data.payload);
  };

  // Toggle Legend Visibility
  const toggleLegend = (data) => {
    const { dataKey } = data;
    setLegendOpacity(prev => ({
      ...prev,
      [dataKey]: prev[dataKey] === 1 ? 0.3 : 1
    }));
  };

  return (
    <div className="p-4 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {/* --- UPDATED Stats Cards --- */}
      <StatsCard 
        title={t.prodYTD} 
        value="42.6 MT" 
        change="+5.2%" 
        icon={TrendingUp} 
        iconBgColor="bg-blue-100"
        iconTextColor="text-blue-600"
      />
      <StatsCard 
        title={t.marketPrice} 
        value="₹5150/qtl" 
        change="+1.8%" 
        icon={IndianRupee} 
        iconBgColor="bg-green-100"
        iconTextColor="text-green-600"
      />
      <StatsCard 
        title={t.warehouseCap} 
        value="82%" 
        icon={Warehouse} 
        iconBgColor="bg-yellow-100"
        iconTextColor="text-yellow-600"
      />
      <StatsCard 
        title={t.activeAdvisories} 
        value="3" 
        icon={Bell} 
        iconBgColor="bg-red-100"
        iconTextColor="text-red-600"
      />

      {/* --- Synchronized Charts Block --- */}
      <div className="col-span-1 sm:col-span-2 lg:col-span-4 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">{t.priceForecast}</h3>
        {/* --- Price Chart --- */}
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={priceForecastData} syncId="priceAndVolume">
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis 
              yAxisId="left" 
              domain={['dataMin - 100', 'dataMax + 100']} 
              fontSize={12} 
              tickFormatter={(val) => `₹${val/1000}k`} 
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              fontSize={12} 
              tickFormatter={(val) => `${val/1000}k`}
              domain={[0, 'dataMax + 500']} // Ensure volume starts at 0
            />
            <Tooltip content={<CustomTooltip t={t} />} cursor={{ stroke: '#10b981', strokeDasharray: '3 3' }} />
            <Legend />
            <ReferenceLine y={avgPrice} yAxisId="left" label={{ value: `${t.avgPrice} (₹${avgPrice.toFixed(0)})`, position: 'insideTopLeft', fill: '#6b7280', fontSize: 12 }} stroke="#6b7280" strokeDasharray="3 3" />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="price" 
              stroke="#10b981" 
              strokeWidth={2} 
              activeDot={<PulsingActiveDot />} // Pulsing Dot
              name="Price" // Explicit name for tooltip
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="volume"
              fill="#818cf8"
              stroke="#6366f1"
              fillOpacity={0.3}
              name={t.tradingVolume} // Translated name
            />
            <Brush dataKey="name" height={30} stroke="#10b981" fill="#f0fdf4" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* --- UPDATED Bar Chart Block --- */}
      <div className="col-span-1 sm:col-span-2 lg:col-span-2 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">{t.supplyDemand}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={supplyDemandData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis fontSize={12} unit=" MT" />
            <Tooltip content={<CustomTooltip t={t} />} cursor={{ fill: 'rgba(206, 206, 206, 0.2)' }} />
            {/* --- Toggleable Legend --- */}
            <Legend onClick={toggleLegend} wrapperStyle={{ cursor: 'pointer' }} />
            <Bar dataKey="supply" fill="#3b82f6" name={t.supply} onClick={handleBarClick} cursor="pointer" opacity={legendOpacity.supply} />
            <Bar dataKey="demand" fill="#ef4444" name={t.demand} onClick={handleBarClick} cursor="pointer" opacity={legendOpacity.demand} />
          </BarChart>
        </ResponsiveContainer>
        {/* --- Click Interaction --- */}
        {clickedChartData && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <Info className="w-5 h-5 text-gray-500" />
              <p className="text-sm text-gray-700">
                <span className="font-semibold">{t.clickedOn} {clickedChartData.name}:</span> {t.supply} {clickedChartData.supply} MT, {t.demand} {clickedChartData.demand} MT
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions & Advisories */}
      <div className="col-span-1 sm:col-span-2 lg:col-span-2 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-900">{t.activeAdvisories}</h3>
          <button onClick={() => setPage('advisories')} className="text-sm font-medium text-green-600 hover:text-green-800">
            {t.viewAll}
          </button>
        </div>
        <div className="space-y-4"> {/* Changed to vertical stack */}
          {mockAdvisories(t).slice(0, 3).map(advisory => (
            <AdvisoryCard key={advisory.id} advisory={advisory} isPreview />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- UPDATED AdvisoryCard (rounded-xl) ---
const AdvisoryCard = ({ advisory, isPreview = false }) => {
  const Icon = advisory.icon;
  return (
    <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl transition-all hover:shadow-md hover:border-gray-300">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-full ${advisory.type === 'Weather' ? 'bg-blue-100' : advisory.type === 'Pest' ? 'bg-red-100' : 'bg-green-100'}`}>
          <Icon className={`w-5 h-5 ${advisory.type === 'Weather' ? 'text-blue-600' : advisory.type === 'Pest' ? 'text-red-600' : 'text-green-600'}`} />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{advisory.title}</h4>
          <span className="text-xs text-gray-500">{advisory.area} • {advisory.date}</span>
        </div>
      </div>
      {!isPreview && (
        <p className="text-sm text-gray-700 mt-3">{advisory.details}</p>
      )}
    </div>
  );
};

const AdvisoriesPage = ({ t }) => (
  <div className="p-4 sm:p-8">
    <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t.allAdvisories}</h2>
    <div className="space-y-4">
      {mockAdvisories(t).map(advisory => (
        <AdvisoryCard key={advisory.id} advisory={advisory} />
      ))}
    </div>
  </div>
);

// --- UPDATED LogisticsPage (rounded-xl) ---
const LogisticsPage = ({ t }) => (
  <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
    {/* Shipments */}
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t.shipmentTracking}</h2>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <ul className="divide-y divide-gray-200">
          {mockShipments.map(shipment => (
            <li key={shipment.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center sm:justify-between">
              <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                <shipment.icon className={`w-6 h-6 ${shipment.status === 'Delivered' ? 'text-green-500' : shipment.status === 'In Transit' ? 'text-blue-500' : 'text-yellow-500'}`} />
                <div>
                  <p className="font-medium text-gray-900">{shipment.id}</p>
                  <p className="text-sm text-gray-500">{shipment.from} → {shipment.to}</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium 
                  ${shipment.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                    shipment.status === 'In Transit' ? 'bg-blue-100 text-blue-700' : 
                    'bg-yellow-100 text-yellow-700'}`}>
                  {shipment.status}
                </span>
                <p className="text-sm text-gray-500 mt-1">Est: {shipment.expected}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
    
    {/* Warehouse Status */}
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t.warehouseStatus}</h2>
      <div className="space-y-4">
        {mockWarehouses.map(wh => {
          const percentage = (wh.current / wh.capacity) * 100;
          return (
            <div key={wh.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-900">{wh.id} - {wh.location}</p>
                  <p className="text-sm text-gray-500">{wh.type}</p>
                </div>
                <span className="text-lg font-bold text-gray-800">{percentage.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-green-600 h-2.5 rounded-full" 
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <p className="text-right text-sm text-gray-500 mt-2">{wh.current.toLocaleString()} / {wh.capacity.toLocaleString()} MT</p>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

// --- UPDATED MarketplacePage (rounded-xl) ---
const MarketplacePage = ({ t }) => (
  <div className="p-4 sm:p-8">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4 sm:mb-0">{t.marketListings}</h2>
      <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 text-sm w-full sm:w-auto">
        {t.createListing}
      </button>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Buy Listings */}
      <div className="lg:col-span-2">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.buyOrders}</h3>
        
        {/* Mobile/Tablet Card View */}
        <div className="space-y-4 md:hidden">
          {mockMarketListings.map(listing => (
            <div key={listing.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{listing.product}</h3>
                  <p className="text-sm text-gray-500">By: {listing.by}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${listing.type === 'BUY' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                  {listing.type}
                </span>
              </div>
              <div className="flex justify-between items-end mt-4">
                <div>
                  <p className="text-lg font-bold text-green-600">₹{listing.price.toLocaleString()}/qtl</p>
                  <p className="text-sm text-gray-600">{listing.quantity} {t.quantity}</p>
                </div>
                <button className="bg-green-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-green-700">
                  {t.contact}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.product}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.quantity}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.pricePerQtl}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.listedBy}</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">{t.action}</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockMarketListings.map(listing => (
                <tr key={listing.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${listing.type === 'BUY' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                      {listing.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{listing.product}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{listing.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">₹{listing.price.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{listing.by}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-green-600 hover:text-green-800">{t.contact}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Sell Produce Form */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.sellProduce}</h3>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <form className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">{t.product}</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500">
                <option>Soybean</option>
                <option>Mustard Seed</option>
                <option>Groundnut</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">{t.quantity}</label>
              <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">{t.pricePerQtl}</label>
              <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500" />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition-all">
              {t.createListing}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

// --- UPDATED TraceabilityPage (rounded-xl) ---
const TraceabilityPage = ({ t }) => {
  const [batchId, setBatchId] = useState('');
  const [timeline, setTimeline] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (mockTraceData[batchId]) {
      setTimeline(mockTraceData[batchId]);
      setError('');
    } else {
      setTimeline(null);
      setError(t.batchNotFound);
    }
  };

  return (
    <div className="p-4 sm:p-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t.farmToFork}</h2>
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 max-w-lg mb-8">
        <input 
          type="text" 
          value={batchId}
          onChange={(e) => setBatchId(e.target.value)}
          placeholder={t.enterBatchId}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 flex items-center justify-center space-x-2">
          <Search className="w-5 h-5" />
          <span>{t.trace}</span>
        </button>
      </form>
      
      {error && <p className="text-red-500 text-sm mb-6">{error}</p>}

      {timeline && (
        <div className="max-w-2xl bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">{t.timelineForBatch} {batchId}</h3>
          <ol className="relative border-l border-gray-300">
            {timeline.map(step => (
              <li key={step.id} className="mb-10 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-green-100 rounded-full -left-4 ring-8 ring-white">
                  <step.icon className="w-5 h-5 text-green-700" />
                </span>
                <h4 className="flex items-center mb-1 text-lg font-semibold text-gray-900">{step.name}</h4>
                <time className="block mb-2 text-sm font-normal leading-none text-gray-500">{step.date} • {step.location}</time>
                <p className="text-base font-normal text-gray-600">{step.details}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

// --- UPDATED FinancePage (rounded-xl) ---
const FinancePage = ({ t }) => (
  <div className="p-4 sm:p-8">
    <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t.creditInsurance}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Credit Module */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.farmCredit}</h3>
        <p className="text-sm text-gray-600 mb-4">{t.farmCreditDesc}</p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <p className="text-sm text-gray-500">{t.availCredit}</p>
          <p className="text-2xl font-bold text-green-700">₹2,50,000</p>
        </div>
        <button className="w-full bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700">
          {t.applyLoan}
        </button>
      </div>
      
      {/* Insurance Module */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.cropInsurance}</h3>
        <p className="text-sm text-gray-600 mb-4">{t.cropInsuranceDesc}</p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
          <p className="text-sm text-gray-500">{t.activePolicy}</p>
          <p className="text-2xl font-bold text-blue-700">PMFBY-SOY-10A</p>
        </div>
        <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700">
          {t.managePolicies}
        </button>
      </div>
    </div>
  </div>
);


// --- Main Dashboard Component ---

export default function DashboardApp() {
  const [currentPage, setPage] = useState('dashboard');
  const [lang, setLang] = useState('en'); // 'en' or 'ta'
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false); // New state for profile dropdown
  const navigate = useNavigate();
  const t = translations[lang];
  
  const profileMenuRef = useRef(null); // Ref for the profile menu

  // Effect to close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuRef]);


  const handleLogout = () => {
    console.log('Logging out');
    setProfileOpen(false); // Close dropdown
    navigate('/');
  };

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ta' : 'en');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage setPage={setPage} t={t} />;
      case 'advisories':
        return <AdvisoriesPage t={t} />;
      case 'logistics':
        return <LogisticsPage t={t} />;
      case 'marketplace':
        return <MarketplacePage t={t} />;
      case 'traceability':
        return <TraceabilityPage t={t} />;
      case 'finance':
        return <FinancePage t={t} />;
      default:
        return <DashboardPage setPage={setPage} t={t} />;
    }
  };

  const currentPageTitle = {
    'dashboard': t.dashboard,
    'advisories': t.advisories,
    'logistics': t.logistics,
    'marketplace': t.marketplace,
    'traceability': t.traceability,
    'finance': t.finance,
  }[currentPage];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar 
        setPage={setPage} 
        currentPage={currentPage} 
        navigate={navigate}
        t={t}
        isMobileMenuOpen={isMobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          handleLogout={handleLogout} 
          t={t}
          currentPageTitle={currentPageTitle}
          toggleLanguage={toggleLanguage}
          lang={lang}
          setMobileMenuOpen={setMobileMenuOpen}
          isProfileOpen={isProfileOpen}
          setProfileOpen={setProfileOpen}
          profileMenuRef={profileMenuRef} // Pass ref
        />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

