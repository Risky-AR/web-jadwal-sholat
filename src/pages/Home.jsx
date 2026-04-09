import React, { useState } from 'react';
import { api } from '../services/api';
import SearchBox from '../components/SearchBox';
import PrayerCard from '../components/PrayerCard';

const Home = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSchedule = async (id, cityName) => {
    setLoading(true);
    setError(null);
    //mengambil data jadwal sholat berdasarkan id kota yang dipilih dari api.js
    try {
      console.log(' Fetching schedule for city ID:', id, cityName);
      const responseData = await api.getTodaySchedule(id);
      console.log(' FULL API Response:', responseData);
      
      if ((responseData.status === 200 || responseData.status === true) && responseData.data) {
        // Struktur API: data.jadwal['2026-03-30'] = {subuh, dzuhur, ...}
        const jadwalObj = responseData.data.jadwal;
        const dateKey = Object.keys(jadwalObj)[0]; // "2026-03-30"
        const jadwalHariIni = jadwalObj[dateKey];
        
        console.log(' Date key:', dateKey);
        console.log(' Jadwal hari ini:', jadwalHariIni);
        console.log(' Subuh time:', jadwalHariIni.subuh);
        
        setSchedule(jadwalHariIni);
        setSelectedCity({ id, name: cityName });
        setError(null);
      } else {
        throw new Error(responseData.message || 'Data tidak ditemukan');
      }
    } catch (err) {
      console.error(' Fetch error:', err);
      setError(`Gagal memuat jadwal: ${err.message}. Silakan coba kota lain.`);
      setSchedule(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (city) => {
    console.log(' City selected:', city);
    fetchSchedule(city.id, city.lokasi);
  };

  return (
    <main className="min-h-screen pb-12">
      {/* Hero Section */}
      <section className="gradient-bg py-16 px-4">
        <div className="container mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Jadwal Sholat Harian
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Cek waktu sholat untuk kota Anda secara akurat dan praktis. 
            Tidak pernah terlambat untuk ibadah.
          </p>
          <SearchBox onCitySelect={handleCitySelect} />
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-4 -mt-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
            <span className="text-gray-600 font-medium">Memuat jadwal sholat...</span>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-xl text-center mb-6">
            <div className="text-2xl mb-2">⚠️</div>
            <div className="font-semibold">{error}</div>
          </div>
        ) : schedule ? (
          <div className="animate-fade-in">
            <PrayerCard 
              prayers={schedule}
              city={selectedCity?.name}
              date={schedule.tanggal}
            />
          </div>
        ) : (
          <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 text-blue-800 px-6 py-8 rounded-xl text-center mb-6">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="font-bold text-lg mb-2">Silakan Cari Kota Anda</h3>
            <p className="text-sm">Ketikkan nama kota di kolom pencarian di atas untuk melihat jadwal sholat</p>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { icon: '🎯', title: 'Akurat', desc: 'Data langsung dari sumber terpercaya' },
            { icon: '⚡', title: 'Cepat', desc: 'Loading instan dengan teknologi modern' },
            { icon: '📱', title: 'Responsif', desc: 'Tampil sempurna di semua perangkat' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md card-hover text-center">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-bold text-gray-800 mb-2">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;