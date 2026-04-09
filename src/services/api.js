// src/services/api.js

const BASE_URL = 'https://api.myquran.com/v3/sholat';

export const api = {
  // API 1: Informasi Sholat
  getInfo: async () => {
    try {
      const response = await fetch(`${BASE_URL}`);
      const data = await response.json();
      console.log(' API Info Response:', data);
      return data;
    } catch (error) {
      console.error(' Error getInfo:', error);
      throw error;
    }
  },

  // API 2: Semua Kab/Kota
  getAllCities: async () => {
    try {
      const response = await fetch(`${BASE_URL}/kabkota/semua`);
      const data = await response.json();
      console.log(' API All Cities Response:', data);
      return data;
    } catch (error) {
      console.error(' Error getAllCities:', error);
      throw error;
    }
  },

  // API 3: Kab/Kota berdasarkan ID
  getCityById: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/kabkota/${id}`);
      const data = await response.json();
      console.log(` API City by ID (${id}):`, data);
      return data;
    } catch (error) {
      console.error(` Error getCityById:`, error);
      throw error;
    }
  },

  // API 4: Pencarian Kab/Kota
  searchCities: async (keyword) => {
    try {
      const url = `${BASE_URL}/kabkota/cari/${encodeURIComponent(keyword)}`;
      console.log(' Searching API URL:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      console.log(' API Search Response:', data);
      console.log(' Response status:', data.status);
      console.log(' Response data:', data.data);
      console.log(' Data length:', data.data ? data.data.length : 0);
      
      return data;
    } catch (error) {
      console.error(' Error searchCities:', error);
      throw error;
    }
  },

  // API 5: Jadwal Sholat Hari Ini
  getTodaySchedule: async (id) => {
    try {
      const url = `${BASE_URL}/jadwal/${id}/today`;
      console.log(' Fetching schedule URL:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      console.log(' Schedule Response:', data);
      return data;
    } catch (error) {
      console.error(' Error getTodaySchedule:', error);
      throw error;
    }
  },
};