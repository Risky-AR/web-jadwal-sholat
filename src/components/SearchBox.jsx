import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const SearchBox = ({ onCitySelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  // Debounce search - tunggu 500ms setelah user berhenti mengetik
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length >= 3) {
        performSearch(query);
      } else {
        setResults([]);
        setShowDropdown(false);
        setSearchError(null);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = async (searchQuery) => {
  setLoading(true);
  setSearchError(null);
  try {
    console.log(' Starting search for:', searchQuery);
    const data = await api.searchCities(searchQuery);
    
    console.log(' Full API response:', data);
    console.log(' Status:', data.status);
    console.log(' Data:', data.data);
    
    // Cek response API
    const isSuccess = data.status === 200 || data.status === true;
    
    if (isSuccess) {
      if (data.data && Array.isArray(data.data) && data.data.length > 0) {
        console.log(' Found', data.data.length, 'cities');
        setResults(data.data);
        setShowDropdown(true);
        setSearchError(null);
      } 
    } else {
      console.error(' API error status:', data.status);
      setResults([]);
      setShowDropdown(true);
      setSearchError(data.message || '.');
    }
  } catch (error) {
    console.error(' Search error:', error);
    setSearchError('Terjadi kesalahan. Periksa koneksi internet Anda.');
    setResults([]);
    setShowDropdown(true);
  } finally {
    setLoading(false);
  }
};

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
  };

  const handleInputFocus = () => {
    if (results.length > 0 || searchError) {
      setShowDropdown(true);
    }
  };

  const selectCity = (city) => {
    console.log(' City selected:', city);
    onCitySelect(city); // Kirim ke komponen induk
    setQuery('');       // Kosongkan input
    setResults([]);     // Hapus hasil pencarian
    setShowDropdown(false); // Sembunyikan dropdown
    setSearchError(null); // Hapus error
  };

  // Close Dropdown Saat Klik Luar
  useEffect(() => { 
    const handleClickOutside = (event) => {
      if (!event.target.closest('.search-container')) {
        setShowDropdown(false);
      } 
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto search-container">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder="Cari kota/kabupaten..."
          className="w-full px-5 py-3 pl-12 rounded-xl border-2 border-gray-200 
                     focus:border-primary focus:outline-none focus:ring-4 
                     focus:ring-primary/20 transition shadow-lg text-gray-800"
        />
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
          🔍
        </span>
        {loading && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent"></div>
          </span>
        )}
      </div>
      
      {/* Dropdown Results */}
      {showDropdown && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl 
                        border-2 border-gray-100 overflow-hidden max-h-80 overflow-y-auto">
          {loading ? (
            <div className="p-6 text-center text-gray-500">
              <div className="animate-spin rounded-full h-8 w-8 border-3 border-primary border-t-transparent mx-auto mb-3"></div>
              <p className="text-sm">Mencari kota...</p>
            </div>
          ) : searchError ? (
            <div className="p-4 text-center text-red-600 bg-red-50">
              <span className="text-2xl block mb-2">⚠️</span>
              <p className="text-sm font-medium">{searchError}</p>
            </div>
          ) : results.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-2 bg-gray-50 text-xs text-gray-500 font-semibold border-b border-gray-100">
                {results.length} kota ditemukan
              </div>
              {results.map((city, index) => (
                <button
                  key={city.id}
                  onClick={() => selectCity(city)}
                  className="w-full px-5 py-3 text-left hover:bg-gradient-to-r hover:from-primary/10 hover:to-secondary/10 
                             border-b border-gray-50 last:border-0 transition-all duration-200
                             flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {index + 1}
                    </span>
                    <span className="font-medium text-gray-800 group-hover:text-primary transition">
                      {city.lokasi}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                    ID: {city.id}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default SearchBox;