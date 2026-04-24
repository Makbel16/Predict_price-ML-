import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.predict": "Predict",
      "nav.profile": "Profile",
      "nav.login": "Login",
      "nav.signup": "Sign Up",
      "nav.logout": "Logout",

      // Home
      "home.title": "🇪🇹 Ethiopian Price Predictor",
      "home.subtitle": "AI-Powered Price Estimation for Houses, Cars & Food",
      "home.description": "Get accurate price predictions for Ethiopian real estate, vehicles, and agricultural products using advanced machine learning.",
      "home.getStarted": "Get Started",

      // Categories
      "categories.houses": "🏠 Houses",
      "categories.cars": "🚗 Cars",
      "categories.food": "🥕 Food Products",

      // Auth
      "auth.login": "Login",
      "auth.signup": "Sign Up",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.confirmPassword": "Confirm Password",
      "auth.name": "Full Name",
      "auth.loginButton": "Login",
      "auth.signupButton": "Create Account",
      "auth.switchToSignup": "Don't have an account? Sign up",
      "auth.switchToLogin": "Already have an account? Login",

      // Predictor
      "predict.title": "Price Predictor",
      "predict.selectCategory": "Select Category",
      "predict.predict": "Predict Price",
      "predict.result": "Predicted Price",

      // House fields
      "house.sqft": "Square Feet",
      "house.bedrooms": "Bedrooms",
      "house.age": "Age (years)",
      "house.location": "Location",

      // Car fields
      "car.year": "Year",
      "car.mileage": "Mileage (km)",
      "car.engineSize": "Engine Size (L)",
      "car.fuelType": "Fuel Type",
      "car.transmission": "Transmission",
      "car.condition": "Condition",
      "car.location": "Location",

      // Food fields
      "food.quantity": "Quantity (kg)",
      "food.quality": "Quality",
      "food.season": "Season",
      "food.location": "Location",
      "food.category": "Category",

      // Footer
      "footer.about": "About",
      "footer.contact": "Contact",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.poweredBy": "Powered by AI & Ethiopian Data",

      // Common
      "common.loading": "Loading...",
      "common.error": "Error",
      "common.success": "Success",
      "common.cancel": "Cancel",
      "common.save": "Save",
      "common.delete": "Delete"
    }
  },
  am: {
    translation: {
      // Navigation
      "nav.home": "ቤት",
      "nav.predict": "የዋጋ ማብቂያ",
      "nav.profile": "መገለጫ",
      "nav.login": "ግባ",
      "nav.signup": "ተመዝገብ",
      "nav.logout": "ውጣ",

      // Home
      "home.title": "🇪🇹 የኢትዮጵያ የዋጋ ማብቂያ",
      "home.subtitle": "የኢአይ ሃርድዌር ባህሪ ለቤቶች፣ መኪናዎች እና ምግቦች የዋጋ ማብቂያ",
      "home.description": "የላቀ ሜሻን ለርኒንግ ባህሪ በመጠቀም ለኢትዮጵያ ሪል እስትዬት፣ ተሽከርካሪዎች እና የግብርና ምርቶች ትክክለኛ የዋጋ ማብቂያ ያገኛሉ።",
      "home.getStarted": "ጀምር",

      // Categories
      "categories.houses": "🏠 ቤቶች",
      "categories.cars": "🚗 መኪናዎች",
      "categories.food": "🥕 ምግቦች",

      // Auth
      "auth.login": "ግባ",
      "auth.signup": "ተመዝገብ",
      "auth.email": "ኢሜይል",
      "auth.password": "የይለፍ ቃል",
      "auth.confirmPassword": "የይለፍ ቃል አረጋግጥ",
      "auth.name": "ሙሉ ስም",
      "auth.loginButton": "ግባ",
      "auth.signupButton": "መለያ ፍጠር",
      "auth.switchToSignup": "መለያ የለህም? ተመዝገብ",
      "auth.switchToLogin": "መለያ አለህ? ግባ",

      // Predictor
      "predict.title": "የዋጋ ማብቂያ",
      "predict.selectCategory": "ምድብ ምረጥ",
      "predict.predict": "ዋጋ አብቅ",
      "predict.result": "የተባለው ዋጋ",

      // House fields
      "house.sqft": "ካሬ ገጽታ",
      "house.bedrooms": "የመኝታ ክፍሎች",
      "house.age": "እድሜ (አመት)",
      "house.location": "አድራሻ",

      // Car fields
      "car.year": "አመት",
      "car.mileage": "የተራመው ርቀት (ኪሎ ሜትር)",
      "car.engineSize": "የእንጂን መጠን (ሊትር)",
      "car.fuelType": "የሞተር አይነት",
      "car.transmission": "ትራንስሚሽን",
      "car.condition": "ሁኔታ",
      "car.location": "አድራሻ",

      // Food fields
      "food.quantity": "መጠን (ኪሎ ግራም)",
      "food.quality": "ጥሩነት",
      "food.season": "ሌት",
      "food.location": "አድራሻ",
      "food.category": "ምድብ",

      // Footer
      "footer.about": "ስለ እኛ",
      "footer.contact": "ተገናኝ",
      "footer.privacy": "የግል የሆነ ፖሊሲ",
      "footer.terms": "የአገልግሎት ውሎች",
      "footer.poweredBy": "በኢአይ እና የኢትዮጵያ ውሂብ የተሰራ",

      // Common
      "common.loading": "በማስገባበጥ ላይ...",
      "common.error": "ስህተት",
      "common.success": "ስኬት",
      "common.cancel": "ሰርዝ",
      "common.save": "አስቀምጥ",
      "common.delete": "ሰርዝ"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;