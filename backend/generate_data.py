import pandas as pd
import numpy as np
import os

def generate_car_data():
    """Generate realistic Ethiopian car price data"""
    np.random.seed(42)

    # Ethiopian car brands and models (common ones)
    brands = ['Toyota', 'Nissan', 'Hyundai', 'Kia', 'Suzuki', 'Honda', 'Mitsubishi', 'Ford', 'Volkswagen']
    models = {
        'Toyota': ['Corolla', 'Vitz', 'Hilux', 'Land Cruiser', 'Camry', 'RAV4'],
        'Nissan': ['Sunny', 'Patrol', 'Navara', 'Altima', 'Qashqai'],
        'Hyundai': ['Tucson', 'Santa Fe', 'Elantra', 'Accent', 'Creta'],
        'Kia': ['Sportage', 'Sorento', 'Rio', 'Cerato', 'Picanto'],
        'Suzuki': ['Swift', 'Vitara', 'Jimny', 'Ertiga', 'Ciaz'],
        'Honda': ['Civic', 'CR-V', 'Accord', 'HR-V', 'City'],
        'Mitsubishi': ['Pajero', 'L200', 'Outlander', 'ASX', 'Mirage'],
        'Ford': ['Ranger', 'Explorer', 'Focus', 'Fiesta', 'Everest'],
        'Volkswagen': ['Golf', 'Polo', 'Tiguan', 'Passat', 'Touareg']
    }

    # Generate data
    n_samples = 2000

    data = []
    for _ in range(n_samples):
        brand = np.random.choice(brands)
        model = np.random.choice(models[brand])

        # Car specifications
        year = np.random.randint(2010, 2024)
        mileage = np.random.randint(0, 300000) if year < 2024 else np.random.randint(0, 50000)
        engine_size = np.random.choice([1.0, 1.2, 1.4, 1.5, 1.6, 1.8, 2.0, 2.5, 3.0, 3.5, 4.0])
        fuel_type = np.random.choice(['Petrol', 'Diesel'], p=[0.7, 0.3])
        transmission = np.random.choice(['Manual', 'Automatic'], p=[0.6, 0.4])
        condition = np.random.choice(['Excellent', 'Good', 'Fair', 'Poor'], p=[0.2, 0.5, 0.2, 0.1])

        # Location (Ethiopian cities)
        locations = ['Addis Ababa', 'Dire Dawa', 'Mekelle', 'Hawassa', 'Bahir Dar', 'Gondar', 'Dessie', 'Jimma', 'Jijiga', 'Shashamane']
        location = np.random.choice(locations, p=[0.4, 0.1, 0.08, 0.07, 0.06, 0.06, 0.05, 0.05, 0.05, 0.08])

        # Base price calculation (in ETB)
        base_price = 500000  # 500k ETB minimum

        # Year factor (newer cars are more expensive)
        year_factor = (2024 - year) * 50000

        # Mileage factor (lower mileage = higher price)
        mileage_factor = max(0, (300000 - mileage) / 300000) * 2000000

        # Engine size factor
        engine_factor = engine_size * 300000

        # Fuel type factor
        fuel_factor = 200000 if fuel_type == 'Diesel' else 0

        # Transmission factor
        trans_factor = 300000 if transmission == 'Automatic' else 0

        # Condition factor
        condition_multipliers = {'Excellent': 1.2, 'Good': 1.0, 'Fair': 0.8, 'Poor': 0.6}
        condition_factor = condition_multipliers[condition]

        # Location factor (Addis Ababa is most expensive)
        location_multipliers = {
            'Addis Ababa': 1.3, 'Dire Dawa': 1.1, 'Mekelle': 1.0, 'Hawassa': 1.0,
            'Bahir Dar': 0.95, 'Gondar': 0.95, 'Dessie': 0.9, 'Jimma': 0.9,
            'Jijiga': 0.85, 'Shashamane': 0.85
        }
        location_factor = location_multipliers[location]

        # Brand premium
        brand_premiums = {
            'Toyota': 1.1, 'Honda': 1.15, 'Nissan': 1.05, 'Hyundai': 1.0,
            'Kia': 1.0, 'Suzuki': 0.95, 'Mitsubishi': 1.1, 'Ford': 1.05, 'Volkswagen': 1.05
        }
        brand_factor = brand_premiums[brand]

        # Calculate final price
        price = (base_price + year_factor + mileage_factor + engine_factor +
                fuel_factor + trans_factor) * condition_factor * location_factor * brand_factor

        # Add some randomness
        price *= np.random.uniform(0.9, 1.1)

        # Ensure reasonable bounds
        price = max(300000, min(price, 15000000))  # 300k to 15M ETB

        data.append({
            'brand': brand,
            'model': model,
            'year': year,
            'mileage': mileage,
            'engine_size': engine_size,
            'fuel_type': fuel_type,
            'transmission': transmission,
            'condition': condition,
            'location': location,
            'price_birr': round(price, -3)  # Round to nearest 1000
        })

    return pd.DataFrame(data)

def generate_food_data():
    """Generate realistic Ethiopian food product price data"""
    np.random.seed(123)

    # Ethiopian food products
    products = [
        'Teff', 'Wheat', 'Maize', 'Barley', 'Sorghum', 'Red Onion', 'White Onion',
        'Tomato', 'Potato', 'Carrot', 'Cabbage', 'Lettuce', 'Banana', 'Orange',
        'Mango', 'Apple', 'Avocado', 'Coffee Beans', 'Red Lentils', 'Yellow Peas',
        'Chickpeas', 'Groundnut', 'Palm Oil', 'Cooking Oil', 'Sugar', 'Salt',
        'Rice', 'Pasta', 'Milk', 'Cheese', 'Butter', 'Eggs', 'Chicken', 'Beef',
        'Lamb', 'Fish', 'Honey', 'Spices Mix', 'Berbere', 'Mitmita'
    ]

    # Product categories
    categories = {
        'grains': ['Teff', 'Wheat', 'Maize', 'Barley', 'Sorghum', 'Rice'],
        'vegetables': ['Red Onion', 'White Onion', 'Tomato', 'Potato', 'Carrot', 'Cabbage', 'Lettuce'],
        'fruits': ['Banana', 'Orange', 'Mango', 'Apple', 'Avocado'],
        'pulses': ['Red Lentils', 'Yellow Peas', 'Chickpeas'],
        'oils': ['Groundnut', 'Palm Oil', 'Cooking Oil'],
        'dairy': ['Milk', 'Cheese', 'Butter'],
        'protein': ['Eggs', 'Chicken', 'Beef', 'Lamb', 'Fish'],
        'spices': ['Honey', 'Spices Mix', 'Berbere', 'Mitmita'],
        'other': ['Sugar', 'Salt', 'Pasta', 'Coffee Beans']
    }

    # Ethiopian markets/locations
    locations = ['Merkato', 'Shiromeda', 'Piassa', 'Kazanchis', 'Entoto', 'Awash', 'Adama', 'Debre Zeyit']

    # Generate data
    n_samples = 3000

    data = []
    for _ in range(n_samples):
        product = np.random.choice(products)

        # Determine category
        category = None
        for cat, prods in categories.items():
            if product in prods:
                category = cat
                break

        # Quantity (kg or pieces)
        if product in ['Eggs']:
            quantity = np.random.choice([6, 12, 18, 24, 30])  # Eggs come in dozens
        elif product in ['Milk', 'Cooking Oil', 'Palm Oil', 'Groundnut']:
            quantity = np.random.uniform(0.5, 5.0)  # Liters
        else:
            quantity = np.random.uniform(0.5, 50.0)  # kg

        # Quality grade
        quality = np.random.choice(['Premium', 'Standard', 'Basic'], p=[0.2, 0.6, 0.2])

        # Season (affects price)
        season = np.random.choice(['Peak', 'Normal', 'Off-peak'], p=[0.3, 0.5, 0.2])

        # Location
        location = np.random.choice(locations)

        # Base prices by category (ETB per kg/liter)
        base_prices = {
            'grains': {'Teff': 45, 'Wheat': 25, 'Maize': 18, 'Barley': 22, 'Sorghum': 20, 'Rice': 35},
            'vegetables': {'Red Onion': 15, 'White Onion': 12, 'Tomato': 8, 'Potato': 10, 'Carrot': 12, 'Cabbage': 6, 'Lettuce': 8},
            'fruits': {'Banana': 20, 'Orange': 25, 'Mango': 30, 'Apple': 40, 'Avocado': 35},
            'pulses': {'Red Lentils': 55, 'Yellow Peas': 45, 'Chickpeas': 50},
            'oils': {'Groundnut': 120, 'Palm Oil': 85, 'Cooking Oil': 95},
            'dairy': {'Milk': 45, 'Cheese': 180, 'Butter': 220},
            'protein': {'Eggs': 8, 'Chicken': 120, 'Beef': 280, 'Lamb': 320, 'Fish': 200},
            'spices': {'Honey': 300, 'Spices Mix': 150, 'Berbere': 200, 'Mitmita': 250},
            'other': {'Sugar': 35, 'Salt': 5, 'Pasta': 65, 'Coffee Beans': 180}
        }

        base_price = base_prices[category][product] if product in base_prices[category] else 50

        # Quality multiplier
        quality_multipliers = {'Premium': 1.5, 'Standard': 1.0, 'Basic': 0.8}
        quality_factor = quality_multipliers[quality]

        # Season multiplier
        season_multipliers = {'Peak': 1.3, 'Normal': 1.0, 'Off-peak': 0.7}
        season_factor = season_multipliers[season]

        # Location multiplier (Merkato is most expensive)
        location_multipliers = {
            'Merkato': 1.2, 'Shiromeda': 1.1, 'Piassa': 1.15, 'Kazanchis': 1.0,
            'Entoto': 0.95, 'Awash': 0.9, 'Adama': 0.85, 'Debre Zeyit': 0.8
        }
        location_factor = location_multipliers[location]

        # Calculate final price per unit
        price_per_unit = base_price * quality_factor * season_factor * location_factor

        # Add some randomness
        price_per_unit *= np.random.uniform(0.9, 1.1)

        # Total price for the quantity
        total_price = price_per_unit * quantity

        # Ensure reasonable bounds
        total_price = max(10, min(total_price, 50000))  # 10 ETB to 50k ETB

        data.append({
            'product': product,
            'category': category,
            'quantity': round(quantity, 2),
            'unit': 'kg' if product not in ['Milk', 'Cooking Oil', 'Palm Oil', 'Groundnut'] else 'liter',
            'quality': quality,
            'season': season,
            'location': location,
            'price_per_unit': round(price_per_unit, 2),
            'total_price_birr': round(total_price, 2)
        })

    return pd.DataFrame(data)

if __name__ == "__main__":
    print("🚀 Generating Ethiopian market datasets...")

    # Create data directory if it doesn't exist
    os.makedirs('data', exist_ok=True)

    # Generate car data
    print("\n📊 Generating car price data...")
    car_df = generate_car_data()
    car_df.to_csv('data/ethiopian_cars.csv', index=False)
    print(f"✅ Generated {len(car_df)} car records")
    print(f"💰 Price range: {car_df['price_birr'].min():,.0f} - {car_df['price_birr'].max():,.0f} ETB")
    print(f"📍 Sample: {car_df.iloc[0]['brand']} {car_df.iloc[0]['model']} - {car_df.iloc[0]['price_birr']:,.0f} ETB")

    # Generate food data
    print("\n🥕 Generating food product price data...")
    food_df = generate_food_data()
    food_df.to_csv('data/ethiopian_food.csv', index=False)
    print(f"✅ Generated {len(food_df)} food records")
    print(f"💰 Price range: {food_df['total_price_birr'].min():,.2f} - {food_df['total_price_birr'].max():,.2f} ETB")
    print(f"🥕 Sample: {food_df.iloc[0]['quantity']}kg {food_df.iloc[0]['product']} - {food_df.iloc[0]['total_price_birr']:,.2f} ETB")

    print("\n✨ Dataset generation complete!")
    print("📁 Files saved in data/ directory")