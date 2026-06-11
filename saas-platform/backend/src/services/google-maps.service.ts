import axios from 'axios';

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
}

const MOCK_PLACES: Place[] = [
  {
    place_id: 'demo-1',
    name: 'Restaurante do Zé',
    vicinity: 'Rua das Flores, 123 - Centro',
    geometry: { location: { lat: -23.5505, lng: -46.6333 } },
    rating: 4.2,
    user_ratings_total: 150,
    price_level: 2
  },
  {
    place_id: 'demo-2',
    name: 'Padaria São Paulo',
    vicinity: 'Av. Brasil, 456 - Jardim',
    geometry: { location: { lat: -23.5510, lng: -46.6340 } },
    rating: 3.8,
    user_ratings_total: 89,
    price_level: 1
  },
  {
    place_id: 'demo-3',
    name: 'Bar do João',
    vicinity: 'Rua do Comércio, 789 - Bairro Sul',
    geometry: { location: { lat: -23.5520, lng: -46.6350 } },
    rating: 4.5,
    user_ratings_total: 200,
    price_level: 2
  }
];

export const googleMapsService = {
  async searchNearby(location: { lat: number; lng: number }, radius: number, type?: string) {
    if (!GOOGLE_MAPS_API_KEY) {
      return MOCK_PLACES;
    }
    
    const params = new URLSearchParams({
      location: `${location.lat},${location.lng}`,
      radius: radius.toString(),
      key: GOOGLE_MAPS_API_KEY,
      language: 'pt-BR'
    });
    
    if (type) params.append('type', type);
    
    const response = await axios.get(`${BASE_URL}/nearbysearch/json`, { params });
    return response.data.results as Place[];
  },
  
  async getDetails(placeId: string) {
    if (!GOOGLE_MAPS_API_KEY) {
      return MOCK_PLACES.find(p => p.place_id === placeId);
    }
    const response = await axios.get(`${BASE_URL}/details/json`, {
      params: { place_id: placeId, key: GOOGLE_MAPS_API_KEY, language: 'pt-BR' }
    });
    return response.data.result;
  },
  
  async getTextSearch(query: string, location?: { lat: number; lng: number }) {
    if (!GOOGLE_MAPS_API_KEY) {
      return MOCK_PLACES.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }
    const params: any = { query, key: GOOGLE_MAPS_API_KEY, language: 'pt-BR' };
    if (location) params.location = `${location.lat},${location.lng}`;
    
    const response = await axios.get(`${BASE_URL}/textsearch/json`, { params });
    return response.data.results;
  }
};