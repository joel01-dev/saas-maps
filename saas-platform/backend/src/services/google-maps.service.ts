import axios, { AxiosError } from 'axios';

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const BASE_URL = 'https://maps.googleapis.com/maps/api/place';

interface Place {
  place_id: string;
  name: string;
  vicinity: string;
  geometry: { location: { lat: number; lng: number } };
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  types?: string[];
}

interface CacheEntry {
  data: any;
  timestamp: number;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutos
const cache = new Map<string, CacheEntry>();

const MOCK_PLACES: Place[] = [
  {
    place_id: 'demo-1',
    name: 'Restaurante do Zé',
    vicinity: 'Rua das Flores, 123 - Centro',
    geometry: { location: { lat: -23.5505, lng: -46.6333 } },
    rating: 4.2,
    user_ratings_total: 150,
    price_level: 2,
    types: ['restaurant', 'food']
  },
  {
    place_id: 'demo-2',
    name: 'Padaria São Paulo',
    vicinity: 'Av. Brasil, 456 - Jardim',
    geometry: { location: { lat: -23.5510, lng: -46.6340 } },
    rating: 3.8,
    user_ratings_total: 89,
    price_level: 1,
    types: ['bakery', 'food']
  },
  {
    place_id: 'demo-3',
    name: 'Bar do João',
    vicinity: 'Rua do Comércio, 789 - Bairro Sul',
    geometry: { location: { lat: -23.5520, lng: -46.6350 } },
    rating: 4.5,
    user_ratings_total: 200,
    price_level: 2,
    types: ['bar', 'nightlife']
  }
];

function getCachedData(key: string): any | null {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) {
    return entry.data;
  }
  cache.delete(key);
  return null;
}

function setCachedData(key: string, data: any): void {
  cache.set(key, { data, timestamp: Date.now() });
}

function logRequest(method: string, params: any): void {
  console.log(`[GoogleMaps] ${method} request:`, JSON.stringify(params));
}

function logResponse(method: string, data: any): void {
  console.log(`[GoogleMaps] ${method} response received:`, 
    Array.isArray(data) ? `${data.length} items` : 'success');
}

function logError(method: string, error: unknown): void {
  if (error instanceof AxiosError) {
    console.error(`[GoogleMaps] ${method} error:`, {
      status: error.response?.status,
      statusText: error.response?.statusText,
      message: error.message
    });
  } else if (error instanceof Error) {
    console.error(`[GoogleMaps] ${method} error:`, error.message);
  }
}

export const googleMapsService = {
  async searchNearby(location: { lat: number; lng: number }, radius: number, type?: string) {
    logRequest('searchNearby', { location, radius, type });
    
    if (!GOOGLE_MAPS_API_KEY) {
      console.log('[GoogleMaps] API key not configured, returning mock data');
      return MOCK_PLACES;
    }
    
    const cacheKey = `nearby:${location.lat},${location.lng}:${radius}:${type || 'all'}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log('[GoogleMaps] Returning cached data for searchNearby');
      return cached;
    }
    
    try {
      const params = new URLSearchParams({
        location: `${location.lat},${location.lng}`,
        radius: radius.toString(),
        key: GOOGLE_MAPS_API_KEY,
        language: 'pt-BR'
      });
      
      if (type) params.append('type', type);
      
      const response = await axios.get(`${BASE_URL}/nearbysearch/json`, { params });
      const results = response.data.results as Place[];
      
      logResponse('searchNearby', results);
      setCachedData(cacheKey, results);
      
      return results;
    } catch (error) {
      logError('searchNearby', error);
      console.log('[GoogleMaps] API call failed, returning mock data as fallback');
      return MOCK_PLACES;
    }
  },
  
  async getDetails(placeId: string) {
    logRequest('getDetails', { placeId });
    
    if (!GOOGLE_MAPS_API_KEY) {
      console.log('[GoogleMaps] API key not configured, returning mock data');
      return MOCK_PLACES.find(p => p.place_id === placeId);
    }
    
    const cacheKey = `details:${placeId}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log('[GoogleMaps] Returning cached data for getDetails');
      return cached;
    }
    
    try {
      const response = await axios.get(`${BASE_URL}/details/json`, {
        params: { place_id: placeId, key: GOOGLE_MAPS_API_KEY, language: 'pt-BR' }
      });
      
      logResponse('getDetails', response.data.result);
      setCachedData(cacheKey, response.data.result);
      
      return response.data.result;
    } catch (error) {
      logError('getDetails', error);
      console.log('[GoogleMaps] API call failed, returning mock data as fallback');
      return MOCK_PLACES.find(p => p.place_id === placeId);
    }
  },
  
  async getTextSearch(query: string, location?: { lat: number; lng: number }) {
    logRequest('getTextSearch', { query, location });
    
    if (!GOOGLE_MAPS_API_KEY) {
      console.log('[GoogleMaps] API key not configured, returning mock data');
      return MOCK_PLACES.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }
    
    const locationStr = location ? `${location.lat},${location.lng}` : 'none';
    const cacheKey = `textsearch:${query}:${locationStr}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log('[GoogleMaps] Returning cached data for getTextSearch');
      return cached;
    }
    
    try {
      const params: any = { 
        query, 
        key: GOOGLE_MAPS_API_KEY, 
        language: 'pt-BR' 
      };
      if (location) params.location = `${location.lat},${location.lng}`;
      
      const response = await axios.get(`${BASE_URL}/textsearch/json`, { params });
      
      logResponse('getTextSearch', response.data.results);
      setCachedData(cacheKey, response.data.results);
      
      return response.data.results;
    } catch (error) {
      logError('getTextSearch', error);
      console.log('[GoogleMaps] API call failed, returning mock data as fallback');
      return MOCK_PLACES.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }
  },

  clearCache(): void {
    cache.clear();
    console.log('[GoogleMaps] Cache cleared');
  }
};
