from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model import PricePredictor
import uvicorn

# Create FastAPI app
app = FastAPI(title="Ethiopian Price Predictor API", description="Predict prices for houses, cars, and food in Ethiopia")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize predictor
predictor = PricePredictor()

# Define request models
class HouseRequest(BaseModel):
    category: str = "houses"
    sqft: float
    bedrooms: int
    age: int
    location: int

class CarRequest(BaseModel):
    category: str = "cars"
    year: int
    mileage: float
    engine_size: float
    fuel_type: str
    transmission: str
    condition: str
    location: str

class FoodRequest(BaseModel):
    category: str = "food"
    quantity: float
    quality: str
    season: str
    location: str
    category_food: str  # renamed to avoid conflict

# Union request model
class PredictionRequest(BaseModel):
    category: str
    features: dict

# Prediction endpoint
@app.post("/predict")
def predict_price(request: PredictionRequest):
    try:
        category = request.category.lower()
        features = request.features

        if category not in ['houses', 'cars', 'food']:
            raise HTTPException(status_code=400, detail="Invalid category. Must be 'houses', 'cars', or 'food'")

        price = predictor.predict(category, **features)

        # Currency based on category
        currencies = {
            'houses': 'ETB',
            'cars': 'ETB',
            'food': 'ETB/kg'
        }

        return {
            "predicted_price": round(price, 2),
            "currency": currencies[category],
            "category": category
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Get available categories
@app.get("/categories")
def get_categories():
    return {
        "categories": ["houses", "cars", "food"],
        "features": {
            "houses": ["sqft", "bedrooms", "age", "location"],
            "cars": ["year", "mileage", "engine_size", "fuel_type", "transmission", "condition", "location"],
            "food": ["quantity", "quality", "season", "location", "category_food"]
        }
    }

# Root endpoint
@app.get("/")
def root():
    return {"message": "🇪🇹 Ethiopian Multi-Category Price Predictor API is running!"}

# Run the server
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8001)