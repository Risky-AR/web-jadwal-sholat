import React from 'react';

const PrayerCard = ({ prayers, city, date }) => {
  // Debug log
  console.log(' PrayerCard RECEIVED:');
  console.log('  prayers:', prayers);
  console.log('  city:', city);
  console.log('  date:', date);
  
  
  const prayerData = prayers && typeof prayers === 'object' ? prayers : {};
  
  console.log(' Prayer times from data:');
  console.log('  subuh:', prayerData.subuh);
  console.log('  dzuhur:', prayerData.dzuhur);
  console.log('  ashar:', prayerData.ashar);
  console.log('  maghrib:', prayerData.maghrib);
  console.log('  isya:', prayerData.isya);

  const prayerTimes = [
    { name: 'Subuh', time: prayerData.subuh || '--:--', icon: '🌅' },
    { name: 'Dzuhur', time: prayerData.dzuhur || '--:--', icon: '☀️' },
    { name: 'Ashar', time: prayerData.ashar || '--:--', icon: '🌤️' },
    { name: 'Maghrib', time: prayerData.maghrib || '--:--', icon: '🌆' },
    { name: 'Isya', time: prayerData.isya || '--:--', icon: '🌙' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 card-hover animate-fade-in">
      {/* Header Card */}
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{city || 'Pilih Kota'}</h3>
        <p className="text-sm text-gray-500">
          {date || '-'}
        </p>
      </div>

      {/* Prayer Times Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {prayerTimes.map((prayer, index) => (
          <div 
            key={index}
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 
                       text-center card-hover border border-gray-200"
          >
            <div className="text-3xl mb-2">{prayer.icon}</div>
            <div className="font-semibold text-gray-700 text-sm mb-2">{prayer.name}</div>
            <div className="text-primary font-bold text-xl">
              {prayer.time}
            </div>
          </div>
        ))}
      </div>

      {/* Info Tambahan */}
      {prayerData.imsak && (
        <div className="mt-4 pt-4 border-t border-gray-200 text-center">
          <span className="text-xs text-gray-500">
            Imsak: <strong className="text-secondary">{prayerData.imsak}</strong>
          </span>
        </div>
      )}
    </div>
  );
};

export default PrayerCard;