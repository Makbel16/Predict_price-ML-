import React from 'react';
import { useTranslation } from 'react-i18next';
import { User, Mail, Calendar, TrendingUp } from 'lucide-react';

const Profile = ({ user }) => {
  const { t } = useTranslation();

  // Mock user stats
  const stats = {
    predictions: 42,
    joinedDate: 'January 2024',
    favoriteCategory: 'Houses'
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
          <h1 className="text-3xl font-bold text-center">
            {t('nav.profile')}
          </h1>
        </div>

        <div className="p-6">
          {/* User Info */}
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
              <div className="flex items-center space-x-2 text-gray-600 mt-1">
                <Mail className="w-4 h-4" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 mt-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {stats.joinedDate}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-800">{stats.predictions}</div>
              <div className="text-sm text-blue-600">Predictions Made</div>
            </div>
            <div className="bg-green-50 p-6 rounded-lg text-center">
              <User className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-800">{stats.favoriteCategory}</div>
              <div className="text-sm text-green-600">Favorite Category</div>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg text-center">
              <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-800">6</div>
              <div className="text-sm text-purple-600">Months Active</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-white rounded-md">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">Predicted house price in Bole</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
                <span className="text-sm font-semibold text-green-600">2.5M ETB</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white rounded-md">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">Predicted car price for Toyota</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
                <span className="text-sm font-semibold text-green-600">3.2M ETB</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white rounded-md">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">Predicted teff price</p>
                  <p className="text-xs text-gray-500">3 days ago</p>
                </div>
                <span className="text-sm font-semibold text-green-600">85 ETB/kg</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;