import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { predictPrice } from '../api';
import { Home, Car, Apple, TrendingUp, DollarSign } from 'lucide-react';

const Predictor = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('houses');
  const [formData, setFormData] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const categories = [
    {
      id: 'houses',
      name: t('categories.houses'),
      icon: <Home className="w-6 h-6" />,
      color: 'bg-blue-500'
    },
    {
      id: 'cars',
      name: t('categories.cars'),
      icon: <Car className="w-6 h-6" />,
      color: 'bg-green-500'
    },
    {
      id: 'food',
      name: t('categories.food'),
      icon: <Apple className="w-6 h-6" />,
      color: 'bg-orange-500'
    }
  ];

  const categoryFields = {
    houses: [
      { key: 'sqft', label: t('house.sqft'), type: 'number', placeholder: 'e.g., 2000' },
      { key: 'bedrooms', label: t('house.bedrooms'), type: 'number', placeholder: 'e.g., 3' },
      { key: 'age', label: t('house.age'), type: 'number', placeholder: 'e.g., 5' },
      {
        key: 'location',
        label: t('house.location'),
        type: 'select',
        options: [
          { value: 0, label: 'Prime (Bole, Old Airport)' },
          { value: 1, label: 'Premium (Kirkos, CMC)' },
          { value: 2, label: 'Mid-range (Ayat, Summit)' },
          { value: 3, label: 'Affordable (Lafto, Lebu)' }
        ]
      }
    ],
    cars: [
      { key: 'year', label: t('car.year'), type: 'number', placeholder: 'e.g., 2020' },
      { key: 'mileage', label: t('car.mileage'), type: 'number', placeholder: 'e.g., 50000' },
      { key: 'engine_size', label: t('car.engineSize'), type: 'number', step: '0.1', placeholder: 'e.g., 2.0' },
      {
        key: 'fuel_type',
        label: t('car.fuelType'),
        type: 'select',
        options: ['Petrol', 'Diesel', 'Electric', 'Hybrid']
      },
      {
        key: 'transmission',
        label: t('car.transmission'),
        type: 'select',
        options: ['Manual', 'Automatic']
      },
      {
        key: 'condition',
        label: t('car.condition'),
        type: 'select',
        options: ['Excellent', 'Good', 'Fair', 'Poor']
      },
      {
        key: 'location',
        label: t('car.location'),
        type: 'select',
        options: ['Addis Ababa', 'Shashamane', 'Dire Dawa', 'Jimma', 'Bahir Dar']
      }
    ],
    food: [
      { key: 'quantity', label: t('food.quantity'), type: 'number', step: '0.1', placeholder: 'e.g., 10' },
      {
        key: 'quality',
        label: t('food.quality'),
        type: 'select',
        options: ['Premium', 'Standard', 'Basic']
      },
      {
        key: 'season',
        label: t('food.season'),
        type: 'select',
        options: ['Peak', 'Normal', 'Off-peak']
      },
      {
        key: 'location',
        label: t('food.location'),
        type: 'select',
        options: ['Addis Ababa', 'Entoto', 'Kazanchis', 'Merkato', 'Shiromeda', 'Debre Zeyit', 'Piassa']
      },
      {
        key: 'category_food',
        label: t('food.category'),
        type: 'select',
        options: ['grains', 'vegetables', 'protein', 'dairy', 'other']
      }
    ]
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setFormData({});
    setResult(null);
    setError(null);
  };

  const handleInputChange = (key, value) => {
    setFormData({
      ...formData,
      [key]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const result = await predictPrice(selectedCategory, formData);
      setResult(result);
    } catch (err) {
      setError('Failed to predict price. Make sure backend is running!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    const fields = categoryFields[selectedCategory];
    return fields.every(field => {
      const value = formData[field.key];
      return value !== undefined && value !== '' && value !== null;
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-6">
          <h1 className="text-3xl font-bold text-center">
            {t('predict.title')}
          </h1>
          <p className="text-center mt-2 text-blue-100">
            Get accurate price predictions for Ethiopian markets
          </p>
        </div>

        <div className="p-6">
          {/* Category Selection */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              {t('predict.selectCategory')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedCategory === category.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${category.color} text-white`}>
                      {category.icon}
                    </div>
                    <span className="font-medium">{category.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categoryFields[selectedCategory].map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  {field.type === 'select' ? (
                    <select
                      value={formData[field.key] || ''}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select {field.label.toLowerCase()}</option>
                      {field.options.map((option, index) => (
                        <option key={index} value={typeof option === 'object' ? option.value : option}>
                          {typeof option === 'object' ? option.label : option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      step={field.step || '1'}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={!isFormValid() || loading}
                className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <TrendingUp className="w-5 h-5" />
                    <span>{t('predict.predict')}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Result */}
          {result && (
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-800">
                    {t('predict.result')}
                  </h3>
                  <p className="text-2xl font-bold text-green-600">
                    {result.predicted_price.toLocaleString()} {result.currency}
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    Category: {result.category}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Predictor;