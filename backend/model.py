import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler, LabelEncoder
import pickle
import os

class PricePredictor:
    def __init__(self):
        self.models = {}  # Store models for different categories
        self.scalers = {}
        self.encoders = {}
        self.feature_configs = {
            'houses': {
                'file': 'data/ethiopian_houses.csv',
                'features': ['sqft', 'bedrooms', 'age', 'location'],
                'target': 'price_birr',
                'categorical': []
            },
            'cars': {
                'file': 'data/ethiopian_cars.csv',
                'features': ['year', 'mileage', 'engine_size', 'fuel_type', 'transmission', 'condition', 'location'],
                'target': 'price_birr',
                'categorical': ['fuel_type', 'transmission', 'condition', 'location']
            },
            'food': {
                'file': 'data/ethiopian_food.csv',
                'features': ['quantity', 'quality', 'season', 'location', 'category'],
                'target': 'price_per_unit',
                'categorical': ['quality', 'season', 'location', 'category']
            }
        }
        
    def load_data(self, category):
        """Load data for a specific category"""
        config = self.feature_configs.get(category)
        if not config:
            raise ValueError(f"Unknown category: {category}")

        csv_path = config['file']

        if os.path.exists(csv_path):
            print(f"📂 Loading {category} data from {csv_path}")
            df = pd.read_csv(csv_path)
            print(f"✅ Loaded {len(df)} {category} records")
            return df
        else:
            print(f"❌ File not found: {csv_path}")
            return None
    
    def train_all(self):
        """Train models for all categories"""
        print("🚀 Training Ethiopian Price Predictors...")
        print("=" * 60)

        for category in self.feature_configs.keys():
            print(f"\n🏷️ Training {category.upper()} predictor...")
            self.train_category(category)

        print(f"\n✨ All models trained! You can now run: python app.py")
        return True

    def train_category(self, category):
        """Train model for a specific category"""
        config = self.feature_configs[category]
        data = self.load_data(category)

        if data is None:
            print(f"⚠️ No {category} data found. Skipping...")
            return

        print(f"\n📊 {category.title()} Dataset Info:")
        print(f"   Total records: {len(data)}")
        print(f"   Columns: {list(data.columns)}")
        target_col = config['target']
        print(f"   Price range: {data[target_col].min():,.2f} - {data[target_col].max():,.2f}")

        # Prepare features
        features = config['features']
        categorical = config['categorical']

        # Handle categorical features
        X = data[features].copy()
        for cat_feature in categorical:
            if cat_feature in X.columns:
                encoder = LabelEncoder()
                X[cat_feature] = encoder.fit_transform(X[cat_feature].astype(str))
                self.encoders[f"{category}_{cat_feature}"] = encoder

        # Handle missing values
        X = X.fillna(X.mean(numeric_only=True))
        for col in X.select_dtypes(include=['object']).columns:
            X[col] = X[col].fillna(X[col].mode()[0] if not X[col].mode().empty else 'Unknown')

        y = data[target_col].values

        # Scale features
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)

        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X_scaled, y, test_size=0.2, random_state=42
        )

        # Train Random Forest
        print(f"🤖 Training {category} model...")
        model = RandomForestRegressor(
            n_estimators=100,
            max_depth=10,
            random_state=42
        )
        model.fit(X_train, y_train)

        # Evaluate
        train_score = model.score(X_train, y_train)
        test_score = model.score(X_test, y_test)

        print(f"✅ {category.title()} Model Performance:")
        print(f"   Training R²: {train_score:.2%}")
        print(f"   Testing R²: {test_score:.2%}")

        # Store model components
        self.models[category] = model
        self.scalers[category] = scaler

        # Save model
        model_data = {
            'models': self.models,
            'scalers': self.scalers,
            'encoders': self.encoders,
            'feature_configs': self.feature_configs
        }

        with open('models.pkl', 'wb') as f:
            pickle.dump(model_data, f)

        print(f"💾 {category.title()} model saved!")

        return model
    
    def predict(self, category, **kwargs):
        """
        Predict price for a given category

        Parameters:
        - category: 'houses', 'cars', or 'food'
        - kwargs: feature values based on category

        Returns: Predicted price
        """
        if category not in self.models:
            # Load saved models
            if os.path.exists('models.pkl'):
                with open('models.pkl', 'rb') as f:
                    saved = pickle.load(f)
                    self.models = saved['models']
                    self.scalers = saved['scalers']
                    self.encoders = saved['encoders']
                    self.feature_configs = saved['feature_configs']
            else:
                raise Exception("Models not found. Please train first with: python model.py")

        if category not in self.models:
            raise Exception(f"Model for {category} not found. Please train first.")

        config = self.feature_configs[category]
        model = self.models[category]
        scaler = self.scalers[category]

        # Prepare input features
        features = []
        for feature in config['features']:
            if feature not in kwargs:
                raise ValueError(f"Missing required feature: {feature}")
            value = kwargs[feature]

            # Encode categorical features
            if feature in config['categorical']:
                encoder_key = f"{category}_{feature}"
                if encoder_key in self.encoders:
                    try:
                        value = self.encoders[encoder_key].transform([str(value)])[0]
                    except:
                        # Handle unknown categories
                        value = 0
                else:
                    value = 0

            features.append(value)

        # Scale features
        features_scaled = scaler.transform([features])

        # Predict
        prediction = model.predict(features_scaled)[0]

        # Apply minimum prices based on category
        min_prices = {
            'houses': 1000000,  # 1M ETB
            'cars': 500000,     # 500K ETB
            'food': 1           # 1 ETB per unit
        }

        return max(min_prices.get(category, 0), prediction)
    
    def get_location_name(self, code):
        """Convert location code to readable name"""
        location_map = {
            0: "🏙️ Prime (Bole, Old Airport)",
            1: "🏘️ Premium (Kirkos, CMC)",
            2: "🌆 Mid-range (Ayat, Summit)",
            3: "🏠 Affordable (Lafto, Lebu)"
        }
        return location_map.get(code, "Unknown")

# Train the models when script runs
if __name__ == "__main__":
    print("\n" + "=" * 60)
    print("🇪🇹 ETHIOPIAN MULTI-CATEGORY PRICE PREDICTOR")
    print("=" * 60)

    predictor = PricePredictor()
    result = predictor.train_all()

    if result:
        print("\n🔮 Quick Test Predictions:")

        # Test house prediction
        try:
            house_price = predictor.predict('houses', sqft=150, bedrooms=2, age=5, location=1)
            print(f"🏠 House: 150 sqft, 2-bed, 5 years (Premium): {house_price:,.0f} ETB")
        except Exception as e:
            print(f"🏠 House prediction error: {e}")

        # Test car prediction
        try:
            car_price = predictor.predict('cars', year=2020, mileage=50000, engine_size=2.0,
                                        fuel_type='Petrol', transmission='Automatic',
                                        condition='Good', location='Addis Ababa')
            print(f"🚗 Car: 2020, 50K km, 2.0L Petrol Auto (Good): {car_price:,.0f} ETB")
        except Exception as e:
            print(f"🚗 Car prediction error: {e}")

        # Test food prediction
        try:
            food_price = predictor.predict('food', quantity=10, quality='Standard',
                                         season='Normal', location='Addis Ababa', category='vegetables')
            print(f"🥕 Food: 10kg Standard vegetables (Normal season): {food_price:,.2f} ETB/kg")
        except Exception as e:
            print(f"🥕 Food prediction error: {e}")

    else:
        print("\n❌ Training failed. Check your CSV files in backend/data/")