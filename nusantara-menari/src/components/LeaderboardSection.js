import React from 'react';
import { leaderboardData } from '../data/mockData';

const LeaderboardSection = () => {
  const getMedalEmoji = (rank) => {
    switch(rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return rank;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/10 to-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Papan Peringkat Penari Terbaik
        </h2>
        
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-blue-400 p-6">
            <h3 className="text-2xl font-bold text-white text-center">Top 10 Penari Bulan Ini</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Peringkat
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Username
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Poin
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {leaderboardData.map((user, index) => (
                  <tr 
                    key={user.rank}
                    className={`hover:bg-secondary/10 transition-colors duration-200 ${
                      user.rank <= 3 ? 'bg-secondary/5' : ''
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className={`text-2xl font-bold ${
                          user.rank === 1 ? 'text-yellow-500' :
                          user.rank === 2 ? 'text-gray-400' :
                          user.rank === 3 ? 'text-orange-600' :
                          'text-gray-600'
                        }`}>
                          {getMedalEmoji(user.rank)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                          {user.username.charAt(1).toUpperCase()}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-semibold text-gray-900">{user.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="text-lg font-bold text-primary">
                        {user.points.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">pts</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="bg-gray-50 p-6 text-center">
            <p className="text-gray-600">
              Kumpulkan poin dengan mengunggah video tarian dan berinteraksi dengan komunitas!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeaderboardSection;
