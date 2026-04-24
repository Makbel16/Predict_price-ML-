import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TrendingUp, Home as HomeIcon, Car, Apple, ArrowRight, CheckCircle } from 'lucide-react';

const Home = ({ categories }) => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <HomeIcon className="w-8 h-8" />,
      title: t('categories.houses'),
      description: 'Predict house prices based on location, size, and condition',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: t('categories.cars'),
      description: 'Estimate vehicle prices using year, mileage, and specifications',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Apple className="w-8 h-8" />,
      title: t('categories.food'),
      description: 'Get food product prices including teff, onion, and more',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const benefits = [
    'Accurate AI-powered predictions',
    'Real Ethiopian market data',
    'Multiple categories supported',
    'User-friendly interface',
    'Bilingual support (English/Amharic)',
    'Free to use'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {t('home.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            {t('home.subtitle')}
          </p>
          <p className="text-lg mb-12 max-w-3xl mx-auto text-blue-50">
            {t('home.description')}
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg"
          >
            {t('home.getStarted')}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            What We Predict
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center text-white mx-auto mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose EthioPrice?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of users getting accurate price predictions
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg"
          >
            <TrendingUp className="w-5 h-5 mr-2" />
            Start Predicting Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;