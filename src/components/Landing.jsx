import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BrainCircuit,
  ArrowRight,
  Link2,
  Ship,
  UserPlus,
  BarChart,
  RefreshCw,
  TrendingUp,
  Database,
  PieChart,
  ShieldCheck,
  Server,
  CheckCircle,
  Users,
  Menu, // For mobile menu
  X,    // For mobile menu
  Globe, // For language toggle
  Languages // New Icon for Multilingual feature
} from 'lucide-react';

/* --- Animation Styles --- */
// ... (AnimationStyles component remains the same)
const AnimationStyles = () => (
  <style>{`
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .animate-fade-in-up {
      animation: fadeInUp 0.7s ease-out forwards;
      opacity: 0; /* Start hidden */
    }
    
    /* Staggered delays */
    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }
    .delay-400 { animation-delay: 0.4s; }
    .delay-500 { animation-delay: 0.5s; }
  `}</style>
);

// --- Multilingual Support ---
const translations = {
  en: {
    // Header & Footer
    features: 'Features',
    howItWorks: 'How it Works',
    aiInsights: 'AI Insights',
    platformLogin: 'Platform Login',
    platform: 'Platform',
    caseStudies: 'Case Studies',
    company: 'Company',
    aboutUs: 'About Us',
    careers: 'Careers',
    press: 'Press',
    resources: 'Resources',
    blog: 'Blog',
    support: 'Support',
    contactUs: 'Contact Us',
    legal: 'Legal',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    allRightsReserved: 'All rights reserved.',
    taglineFooter: "Digitizing India's agricultural backbone.",

    // Hero Section
    heroBadge: 'AI-Powered Value Chain',
    heroTitle: "Connecting India's Oilseed Future",
    heroSubtitle: "A unified platform for farmers, processors, and retailers. Optimize logistics, predict market trends, and ensure traceability from farm to fork.",
    getStarted: 'Get Started',
    learnMore: 'Learn More',

    // Trusted By
    trustedBy: "Trusted by India's leading FPOs and Processors",

    // Features Section
    featuresTitle: 'A Revolution in Every Seed',
    featuresSubtitle: 'Our platform provides end-to-end integration, empowering every stakeholder in the oilseed value chain.',
    featureAnalyticsTitle: 'AI-Powered Analytics',
    featureAnalyticsDesc: 'Utilize predictive analytics for demand-supply trends and price forecasting. Get smart advisories for crop planning, weather, and pest management.',
    featureTraceTitle: 'Blockchain Traceability',
    featureTraceDesc: 'Ensure complete transparency with blockchain-based traceability. Track every batch from the farm, through processing, to the final product on the shelf.',
    featureLogisticsTitle: 'Optimized Logistics',
    featureLogisticsDesc: 'Gain real-time visibility into procurement, storage, and processing. Minimize post-harvest losses with integrated logistics and warehouse mapping.',
    featureMultiLangTitle: 'Multi-Language Support', // New
    featureMultiLangDesc: 'Built for India, our platform supports multiple languages including Tamil, ensuring accessibility for every farmer.', // New

    // Data Insights Section
    dataInBadge: 'AI-DRIVEN INSIGHTS',
    dataInTitle: 'Make Decisions with Confidence',
    dataInSubtitle: "Our platform doesn't just connect you; it empowers you. We analyze millions of data points—from satellite imagery to local mandi prices—to give you a clear, competitive edge.",
    dataInForecastTitle: 'Predictive Price Forecasts',
    dataInForecastDesc: 'Know the best time to sell. Our AI models predict price fluctuations up to 3 months in advance.',
    dataInRiskTitle: 'Pest & Risk Management',
    dataInRiskDesc: 'Receive hyperlocal alerts for pest outbreaks or adverse weather, with actionable advice to protect your yield.',
    dataInSupplyTitle: 'Supply Chain Optimization',
    dataInSupplyDesc: 'Find the nearest, cheapest, and most efficient logistics, warehousing, and processing partners in real-time.',

    // How it Works Section
    howTitle: 'Simple, Transparent, Powerful',
    howSubtitle: 'Get started in three simple steps and join the digital revolution in agriculture.',
    step1Title: '1. Onboard & Connect',
    step1Desc: 'Register your farm, FPO, or processing unit. Connect to our platform to digitize your inventory and operations in minutes.',
    step2Title: '2. Get AI Insights',
    step2Desc: 'Receive real-time market data, price forecasts, and actionable advisories tailored to your crop, location, and soil.',
    step3Title: '3. Transact & Trace',
    step3Desc: 'Connect directly with verified buyers and sellers in our marketplace. All transactions are tracked on the blockchain for full transparency.',

    // CTA Section
    ctaTitle: "Join the Movement to Secure India's Edible Oil Future",
    ctaSubtitle: "We are building a more resilient, transparent, and profitable agricultural ecosystem. Whether you're a farmer, FPO, processor, or retailer, there's a place for you.",
    ctaButton: 'Access the Platform Now',
  },
  ta: {
    // Header & Footer
    features: 'அம்சங்கள்',
    howItWorks: 'செயல்படும் விதம்',
    aiInsights: 'AI நுண்ணறிவு',
    platformLogin: 'தள உள்நுழைவு',
    platform: 'தளம்',
    caseStudies: 'வழக்கு ஆய்வுகள்',
    company: 'நிறுவனம்',
    aboutUs: 'எங்களைப் பற்றி',
    careers: 'வேலை வாய்ப்புகள்',
    press: 'பத்திரிகை',
    resources: 'வளங்கள்',
    blog: 'வலைப்பதிவு',
    support: 'ஆதரவு',
    contactUs: 'எங்களை தொடர்பு கொள்ள',
    legal: 'சட்டரீதியான',
    privacyPolicy: 'தனியுரிமைக் கொள்கை',
    termsOfService: 'சேவை விதிமுறைகள்',
    allRightsReserved: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    taglineFooter: "இந்தியாவின் விவசாய முதுகெலும்பை டிஜிட்டல் மயமாக்குதல்.",

    // Hero Section
    heroBadge: 'AI-ஆல் இயக்கப்படும் மதிப்புச் சங்கிலி',
    heroTitle: "இந்தியாவின் எண்ணெய் வித்து எதிர்காலத்தை இணைத்தல்",
    heroSubtitle: "விவசாயிகள், செயலிகள் மற்றும் சில்லறை விற்பனையாளர்களுக்கான ஒரு ஒருங்கிணைந்த தளம். தளவாடங்களை மேம்படுத்துங்கள், சந்தைப் போக்குகளைக் கணிக்கவும், பண்ணையிலிருந்து நுகர்வோர் வரை கண்டறியும் தன்மையை உறுதி செய்யவும்.",
    getStarted: 'தொடங்குங்கள்',
    learnMore: 'மேலும் அறிக',

    // Trusted By
    trustedBy: "இந்தியாவின் முன்னணி FPOக்கள் மற்றும் செயலிகளால் நம்பப்படுகிறது",

    // Features Section
    featuresTitle: 'ஒவ்வொரு விதையிலும் ஒரு புரட்சி',
    featuresSubtitle: 'எங்கள் தளம் முழுமையான ஒருங்கிணைப்பை வழங்குகிறது, எண்ணெய் வித்து மதிப்புச் சங்கிலியில் உள்ள ஒவ்வொரு பங்குதாரரையும் மேம்படுத்துகிறது.',
    featureAnalyticsTitle: 'AI-ஆல் இயக்கப்படும் பகுப்பாய்வு',
    featureAnalyticsDesc: 'தேவை-வழங்கல் போக்குகள் மற்றும் விலை முன்னறிவிப்புக்கு முன்கணிப்பு பகுப்பாய்வுகளைப் பயன்படுத்தவும். பயிர் திட்டமிடல், வானிலை மற்றும் பூச்சி மேலாண்மைக்கான ஸ்மார்ட் ஆலோசனைகளைப் பெறுங்கள்.',
    featureTraceTitle: 'பிளாக்செயின் கண்டறியும் தன்மை',
    featureTraceDesc: 'பிளாக்செயின் அடிப்படையிலான கண்டறியும் தன்மையுடன் முழுமையான வெளிப்படைத்தன்மையை உறுதி செய்யவும். பண்ணையிலிருந்து, செயலாக்கம் வழியாக, அலமாரியில் உள்ள இறுதித் தயாரிப்பு வரை ஒவ்வொரு தொகுப்பையும் கண்காணிக்கவும்.',
    featureLogisticsTitle: 'மேம்படுத்தப்பட்ட தளவாடங்கள்',
    featureLogisticsDesc: 'கொள்முதல், சேமிப்பு மற்றும் செயலாக்கத்தில் நிகழ்நேரத் தெரிவுநிலையைப் பெறுங்கள். ஒருங்கிணைந்த தளவாடங்கள் மற்றும் கிடங்கு மேப்பிங் மூலம் அறுவடைக்குப் பிந்தைய இழப்புகளைக் குறைக்கவும்.',
    featureMultiLangTitle: 'பல்வேறு மொழி ஆதரவு', // New
    featureMultiLangDesc: 'இந்தியாவிற்காக உருவாக்கப்பட்டது, எங்கள் தளம் தமிழை உள்ளடக்கிய பல்வேறு மொழிகளை ஆதரிக்கிறது, ஒவ்வொரு விவசாயிக்கும் அணுகலை உறுதி செய்கிறது.', // New

    // Data Insights Section
    dataInBadge: 'AI-உந்துதல் நுண்ணறிவு',
    dataInTitle: 'நம்பிக்கையுடன் முடிவெடுங்கள்',
    dataInSubtitle: "எங்கள் தளம் உங்களை இணைப்பது மட்டுமல்ல; அது உங்களை மேம்படுத்துகிறது. செயற்கைக்கோள் படங்கள் முதல் உள்ளூர் மண்டி விலைகள் வரை மில்லியன் கணக்கான தரவுப் புள்ளிகளை நாங்கள் பகுப்பாய்வு செய்கிறோம்—உங்களுக்கு தெளிவான, போட்டித்தன்மையை வழங்க.",
    dataInForecastTitle: 'முன்கணிப்பு விலை முன்னறிவிப்புகள்',
    dataInForecastDesc: 'விற்க சிறந்த நேரத்தை அறிந்து கொள்ளுங்கள். எங்கள் AI மாதிரிகள் 3 மாதங்களுக்கு முன்னதாக விலை ஏற்ற இறக்கங்களைக் கணிக்கின்றன.',
    dataInRiskTitle: 'பூச்சி மற்றும் இடர் மேலாண்மை',
    dataInRiskDesc: 'பூச்சித் தாக்குதல்கள் அல்லது பாதகமான வானிலைக்கான ஹைப்பர்லோகல் விழிப்பூட்டல்களைப் பெறுங்கள், உங்கள் விளைச்சலைப் பாதுகாக்க செயல் ஆலோசனைகளுடன்.',
    dataInSupplyTitle: 'விநியோகச் சங்கிலி மேம்படுத்தல்',
    dataInSupplyDesc: 'அருகிலுள்ள, மலிவான மற்றும் மிகவும் திறமையான தளவாடங்கள், கிடங்கு மற்றும் செயலாக்க கூட்டாளர்களை நிகழ்நேரத்தில் கண்டறியவும்.',

    // How it Works Section
    howTitle: 'எளிமையானது, வெளிப்படையானது, சக்தி வாய்ந்தது',
    howSubtitle: 'மூன்று எளிய படிகளில் தொடங்கி, விவசாயத்தில் டிஜிட்டல் புரட்சியில் சேரவும்.',
    step1Title: '1. உள்நுழைந்து இணைக்கவும்',
    step1Desc: 'உங்கள் பண்ணை, FPO அல்லது செயலாக்கப் பிரிவைப் பதிவு செய்யவும். உங்கள் இருப்பு மற்றும் செயல்பாடுகளை நிமிடங்களில் டிஜிட்டல் மயமாக்க எங்கள் தளத்துடன் இணையுங்கள்.',
    step2Title: '2. AI நுண்ணறிவுகளைப் பெறுங்கள்',
    step2Desc: 'நிகழ்நேர சந்தைத் தரவு, விலை முன்னறிவிப்புகள் மற்றும் உங்கள் பயிர், இருப்பிடம் மற்றும் மண்ணுக்கு ஏற்ற செயல் ஆலோசனைகளைப் பெறுங்கள்.',
    step3Title: '3. பரிவர்த்தனை & கண்டறி',
    step3Desc: 'எங்கள் சந்தையில் சரிபார்க்கப்பட்ட வாங்குபவர்கள் மற்றும் விற்பனையாளர்களுடன் நேரடியாக இணையுங்கள். முழு வெளிப்படைத்தன்மைக்காக அனைத்து பரிவர்த்தனைகளும் பிளாக்செயினில் கண்காணிக்கப்படுகின்றன.',

    // CTA Section
    ctaTitle: "இந்தியாவின் சமையல் எண்ணெய் எதிர்காலத்தைப் பாதுகாக்க இயக்கத்தில் சேரவும்",
    ctaSubtitle: "நாங்கள் மேலும் நெகிழ்ச்சியான, வெளிப்படையான மற்றும் லாபகரமான விவசாய சுற்றுச்சூழல் அமைப்பைக் கட்டமைக்கிறோம். நீங்கள் ஒரு விவசாயி, FPO, செயலி அல்லது சில்லறை விற்பனையாளராக இருந்தாலும், உங்களுக்கான இடம் உள்ளது.",
    ctaButton: 'இப்போது தளத்தை அணுகவும்',
  }
};


// --- Landing Page Sub-Components ---

const LandingHeader = ({ t, toggleLanguage, lang }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (path) => {
    if (path.startsWith('#')) {
      document.querySelector(path)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(path);
    }
    setIsMenuOpen(false); 
  };
  
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center max-w-7xl">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleLinkClick('/')}>
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          <span className="font-bold text-xl text-gray-800">Oilseed.AI</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="#features" onClick={(e) => { e.preventDefault(); handleLinkClick('#features'); }} className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors">{t.features}</a>
          <a href="#howitworks" onClick={(e) => { e.preventDefault(); handleLinkClick('#howitworks'); }} className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors">{t.howItWorks}</a>
          <a href="#data" onClick={(e) => { e.preventDefault(); handleLinkClick('#data'); }} className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors">{t.aiInsights}</a>
          {/* Language Toggle */}
          <button 
            onClick={toggleLanguage}
            className="flex items-center text-gray-500 hover:text-green-700 transition-colors"
            title="Toggle Language"
          >
            <Globe className="w-5 h-5" />
            <span className="ml-1 text-sm font-medium">{lang === 'en' ? 'EN' : 'த'}</span>
          </button>
          <button
            onClick={() => handleLinkClick('/login')}
            className="bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-all shadow-sm hover:shadow-md"
          >
            {t.platformLogin}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
           {/* Language Toggle (Mobile) */}
           <button 
            onClick={toggleLanguage}
            className="flex items-center text-gray-500 hover:text-green-700 transition-colors"
            title="Toggle Language"
          >
            <Globe className="w-5 h-5" />
            <span className="ml-1 text-sm font-medium">{lang === 'en' ? 'EN' : 'த'}</span>
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 z-40">
          <div className="flex flex-col space-y-2 p-6">
            <a href="#features" onClick={(e) => { e.preventDefault(); handleLinkClick('#features'); }} className="block text-base font-medium text-gray-700 hover:text-green-700 p-2">{t.features}</a>
            <a href="#howitworks" onClick={(e) => { e.preventDefault(); handleLinkClick('#howitworks'); }} className="block text-base font-medium text-gray-700 hover:text-green-700 p-2">{t.howItWorks}</a>
            <a href="#data" onClick={(e) => { e.preventDefault(); handleLinkClick('#data'); }} className="block text-base font-medium text-gray-700 hover:text-green-700 p-2">{t.aiInsights}</a>
            <button
              onClick={() => handleLinkClick('/login')}
              className="w-full mt-2 bg-green-600 text-white px-5 py-3 rounded-lg text-base font-medium hover:bg-green-700 transition-all shadow-sm hover:shadow-md"
            >
              {t.platformLogin}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

const LandingFooter = ({ t }) => (
  // ... (LandingFooter component remains the same, but uses 't')
  <footer className="bg-white border-t border-gray-200">
    <div className="container mx-auto px-6 py-12 max-w-7xl">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            <span className="font-bold text-xl text-gray-800">Oilseed.AI</span>
          </div>
          <p className="text-sm text-gray-500 mt-3">{t.taglineFooter}</p>
        </div>
        <div>
          <h5 className="font-semibold text-gray-800 mb-3">{t.platform}</h5>
          <ul className="space-y-2">
            <li><a href="#features" className="text-sm text-gray-600 hover:text-green-700">{t.features}</a></li>
            <li><a href="#howitworks" className="text-sm text-gray-600 hover:text-green-700">{t.howItWorks}</a></li>
            <li><a href="#data" className="text-sm text-gray-600 hover:text-green-700">{t.aiInsights}</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold text-gray-800 mb-3">{t.company}</h5>
          <ul className="space-y-2">
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.aboutUs}</a></li>
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.careers}</a></li>
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.press}</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold text-gray-800 mb-3">{t.resources}</h5>
          <ul className="space-y-2">
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.blog}</a></li>
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.support}</a></li>
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.contactUs}</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold text-gray-800 mb-3">{t.legal}</h5>
          <ul className="space-y-2">
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.privacyPolicy}</a></li>
            <li><a href="#" className="text-sm text-gray-600 hover:text-green-700">{t.termsOfService}</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Oilseed.AI. {t.allRightsReserved}</p>
      </div>
    </div>
  </footer>
);

const FeatureCard = ({ icon: Icon, title, children }) => (
// ... (FeatureCard component remains the same)
  <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 flex items-center justify-center rounded-lg mb-4">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">
      {children}
    </p>
  </div>
);

// --- UPGRADED MOCK UI ---
// ... (MockAIDashboard component remains the same)
const MockAIDashboard = () => (
  <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-2xl border border-gray-200 p-4 w-full max-w-lg mx-auto aspect-[4/3]">
    <div className="flex h-full space-x-3">
      {/* Sidebar */}
      <div className="w-1/4 bg-white/50 border border-gray-100 rounded-lg p-3 space-y-3 flex flex-col">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-300 rounded-full"></div>
          <div className="h-2 w-10 bg-gray-300 rounded-full"></div>
        </div>
        <div className="h-2 w-full bg-indigo-200 rounded-full"></div>
        <div className="h-2 w-full bg-gray-200 rounded-full"></div>
        <div className="h-2 w-full bg-gray-200 rounded-full"></div>
        <div className="flex-grow"></div>
        <div className="h-2 w-full bg-gray-200 rounded-full"></div>
      </div>
      {/* Content */}
      <div className="w-3/4 flex flex-col space-y-3">
        {/* Header Cards */}
        <div className="flex space-x-3">
          <div className="w-1/2 bg-white border border-gray-100 rounded-lg p-2.5 shadow-sm">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <div className="h-2 w-1/2 bg-gray-300 rounded-full"></div>
            </div>
            <div className="h-3 w-3/4 bg-gray-400 rounded-full mt-2"></div>
          </div>
          <div className="w-1/2 bg-white border border-gray-100 rounded-lg p-2.5 shadow-sm">
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-indigo-500" />
              <div className="h-2 w-1/2 bg-gray-300 rounded-full"></div>
            </div>
            <div className="h-3 w-3/4 bg-gray-400 rounded-full mt-2"></div>
          </div>
        </div>
        {/* Main Chart */}
        <div className="bg-white border border-gray-100 rounded-lg p-3 flex-grow space-y-2 flex flex-col shadow-sm">
          <div className="h-2 w-1/3 bg-gray-300 rounded-full"></div>
          <div className="flex-grow flex items-end space-x-2 px-2">
            <div className="h-1/2 w-1/6 bg-indigo-200 rounded-t-sm"></div>
            <div className="h-1/3 w-1/6 bg-indigo-200 rounded-t-sm"></div>
            <div className="h-2/3 w-1/6 bg-indigo-400 rounded-t-sm"></div>
            <div className="h-1/2 w-1/6 bg-indigo-200 rounded-t-sm"></div>
            <div className="h-3/4 w-1/6 bg-indigo-400 rounded-t-sm"></div>
            <div className="h-1/2 w-1/6 bg-indigo-200 rounded-t-sm"></div>
          </div>
        </div>
        {/* Live Data Row */}
        <div className="flex items-center space-x-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <div className="h-2 w-20 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);

const StepCard = ({ icon: Icon, title, children }) => (
// ... (StepCard component remains the same)
  <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 flex items-center justify-center rounded-lg mb-4">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">
      {children}
    </p>
  </div>
);

// --- "TRUSTED BY" COMPONENT ---
// ... (TrustedBy component remains the same, but uses 't')
const TrustedBy = ({ t }) => (
  <section className="bg-white py-16">
    <div className="container mx-auto px-6 max-w-7xl">
      <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider animate-fade-in-up">
        {t.trustedBy}
      </p>
      {/* On mobile, this will wrap. On desktop, it will be a single row */}
      <div className="flex flex-wrap justify-center items-center gap-x-10 sm:gap-x-12 gap-y-6 mt-8 animate-fade-in-up delay-100">
        <div className="flex items-center space-x-2 text-gray-400">
          <Server className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="text-base sm:text-lg font-medium">AgriCorp</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-400">
          <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="text-base sm:text-lg font-medium">ProFarmers</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-400">
          <Users className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="text-base sm:text-lg font-medium">GreenLeaf</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-400">
          <PieChart className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="text-base sm:text-lg font-medium">KisanUnity</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-400">
          <Database className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="text-base sm:text-lg font-medium">DataHarvest</span>
        </div>
      </div>
    </div>
  </section>
);


// --- "DATA INSIGHTS" COMPONENT ---
// ... (DataInsights component remains the same, but uses 't')
const DataInsights = ({ t }) => (
  <section id="data" className="bg-white py-24">
    <div className="container mx-auto px-6 max-w-7xl">
      {/* Responsive layout: stacks on mobile, grid on desktop */}
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Text content */}
        <div className="animate-fade-in-up order-last md:order-first">
          <span className="text-indigo-700 font-semibold">{t.dataInBadge}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.dataInTitle}</h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8">
            {t.dataInSubtitle}
          </p>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 text-green-700 flex-shrink-0 flex items-center justify-center rounded-full">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{t.dataInForecastTitle}</h4>
                <p className="text-sm text-gray-600">{t.dataInForecastDesc}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 text-green-700 flex-shrink-0 flex items-center justify-center rounded-full">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{t.dataInRiskTitle}</h4>
                <p className="text-sm text-gray-600">{t.dataInRiskDesc}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 text-green-700 flex-shrink-0 flex items-center justify-center rounded-full">
                <Ship className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{t.dataInSupplyTitle}</h4>
                <p className="text-sm text-gray-600">{t.dataInSupplyDesc}</p>
              </div>
            </div>
          </div>
        </div>
        {/* Image content */}
        <div className="flex items-center justify-center animate-fade-in-up delay-200">
          <MockAIDashboard />
        </div>
      </div>
    </div>
  </section>
);

// --- Main Landing Page Component ---

export default function LandingPage() {
  const navigate = useNavigate();
  const [lang, setLang] = useState('en'); // 'en' or 'ta'
  const t = translations[lang];

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ta' : 'en');
  };

  return (
    // overflow-x-hidden is important for animations
    <div className="bg-white text-gray-800 font-inter overflow-x-hidden">
      <AnimationStyles />
      <LandingHeader t={t} toggleLanguage={toggleLanguage} lang={lang} />

      {/* Hero Section */}
      <main>
        <section className="bg-green-50/50">
          <div className="container mx-auto px-6 py-24 md:py-32 max-w-7xl grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Text content */}
            <div className="text-center md:text-left">
              <span className="text-sm font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full animate-fade-in-up">{t.heroBadge}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6 animate-fade-in-up delay-100">
                {t.heroTitle}
              </h1>
              <p className="text-lg text-gray-600 mb-8 animate-fade-in-up delay-200">
                {t.heroSubtitle}
              </p>
              {/* Buttons */}
              <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 justify-center md:justify-start animate-fade-in-up delay-300">
                <button
                  onClick={() => navigate('/login')}
                  className="bg-green-600 text-white px-7 py-3 rounded-lg text-base font-medium hover:bg-green-700 transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-0.5"
                >
                  <span>{t.getStarted}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a href="#features" className="bg-white text-gray-700 px-7 py-3 rounded-lg text-base font-medium hover:bg-gray-100 border border-gray-300 transition-all flex items-center justify-center shadow-lg hover:shadow-gray-500/20 transform hover:-translate-y-0.5">
                  {t.learnMore}
                </a>
              </div>
            </div>
            {/* Image content */}
            <div className="flex items-center justify-center animate-fade-in-up delay-400">
              <MockAIDashboard />
            </div>
          </div>
        </section>

        {/* --- Trusted By Section --- */}
        <TrustedBy t={t} />

        {/* Features Section */}
        <section id="features" className="bg-gray-50/70 py-24">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
              <span className="text-indigo-700 font-semibold">{t.features}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.featuresTitle}</h2>
              <p className="text-base sm:text-lg text-gray-600">
                {t.featuresSubtitle}
              </p>
            </div>
            {/* --- UPDATED Grid Layout --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="animate-fade-in-up delay-100">
                <FeatureCard icon={BrainCircuit} title={t.featureAnalyticsTitle}>
                  {t.featureAnalyticsDesc}
                </FeatureCard>
              </div>
              <div className="animate-fade-in-up delay-200">
                <FeatureCard icon={Link2} title={t.featureTraceTitle}>
                  {t.featureTraceDesc}
                </FeatureCard>
              </div>
              <div className="animate-fade-in-up delay-300">
                <FeatureCard icon={Ship} title={t.featureLogisticsTitle}>
                  {t.featureLogisticsDesc}
                </FeatureCard>
              </div>
              {/* --- NEW Feature Card --- */}
              <div className="animate-fade-in-up delay-400">
                <FeatureCard icon={Languages} title={t.featureMultiLangTitle}>
                  {t.featureMultiLangDesc}
                </FeatureCard>
              </div>
            </div>
          </div>
        </section>
        
        {/* --- Data Insights Section --- */}
        <DataInsights t={t} />

        {/* How it Works Section */}
        <section id="howitworks" className="bg-gray-50/70 py-24">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
              <span className="text-indigo-700 font-semibold">{t.howItWorks}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.howTitle}</h2>
              <p className="text-base sm:text-lg text-gray-600">
                {t.howSubtitle}
              </p>
            </div>
            {/* Responsive Grid */}
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              <div className="animate-fade-in-up delay-100">
                <StepCard icon={UserPlus} title={t.step1Title}>
                  {t.step1Desc}
                </StepCard>
              </div>
              <div className="animate-fade-in-up delay-200">
                <StepCard icon={BarChart} title={t.step2Title}>
                  {t.step2Desc}
                </StepCard>
              </div>
              <div className="animate-fade-in-up delay-300">
                <StepCard icon={RefreshCw} title={t.step3Title}>
                  {t.step3Desc}
                </StepCard>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="about" className="bg-gradient-to-r from-green-600 to-green-800">
          <div className="container mx-auto px-6 py-24 max-w-5xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 animate-fade-in-up">
              {t.ctaTitle}
            </h2>
            <p className="text-lg text-green-100 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-100">
              {t.ctaSubtitle}
            </p>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-green-700 px-8 sm:px-10 py-4 rounded-lg text-base font-bold hover:bg-gray-100 transition-all shadow-2xl transform hover:scale-105 animate-fade-in-up delay-200"
            >
              {t.ctaButton}
            </button>
          </div>
        </section>
      </main>

      <LandingFooter t={t} />
    </div>
  );
}

