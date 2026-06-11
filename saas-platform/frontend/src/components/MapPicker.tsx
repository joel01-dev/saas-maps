import React, { useState, useCallback } from 'react';
import Map, { Marker, NavigationControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const MAPBOX_TOKEN = (import.meta as any).env?.VITE_MAPBOX_TOKEN || '';

interface MapPickerProps {
  onSelect: (location: { lat: number; lng: number }) => void;
  initialLocation?: { lat: number; lng: number };
}

export default function MapPicker({
  onSelect,
  initialLocation = { lat: -23.5505, lng: -46.6333 },
}: MapPickerProps) {
  const [marker, setMarker] = useState(initialLocation);
  const [viewState, setViewState] = useState({
    longitude: initialLocation.lng,
    latitude: initialLocation.lat,
    zoom: 14,
  });

  const handleClick = useCallback(
    (event: any) => {
      const { lat, lng } = event.lngLat;
      const location = { lat, lng };
      setMarker(location);
      onSelect(location);
    },
    [onSelect]
  );

  return (
    <div className="relative w-full h-[300px] rounded-xl overflow-hidden border border-surface-200">
      {MAPBOX_TOKEN ? (
        <Map
          {...viewState}
          onMove={(evt) => setViewState(evt.viewState)}
          onClick={handleClick}
          mapStyle="mapbox://styles/mapbox/light-v11"
          mapboxAccessToken={MAPBOX_TOKEN}
          style={{ width: '100%', height: '100%' }}
          cursor="crosshair"
        >
          <NavigationControl position="top-right" />
          <Marker longitude={marker.lng} latitude={marker.lat} anchor="bottom">
            <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 animate-bounce-gentle" />
          </Marker>
        </Map>
      ) : (
        <MapPlaceholder
          lat={marker.lat}
          lng={marker.lng}
          onUpdate={(lat, lng) => {
            const location = { lat, lng };
            setMarker(location);
            onSelect(location);
          }}
        />
      )}
    </div>
  );
}

function MapPlaceholder({
  lat,
  lng,
  onUpdate,
}: {
  lat: number;
  lng: number;
  onUpdate: (lat: number, lng: number) => void;
}) {
  return (
    <div className="w-full h-full bg-surface-100 flex flex-col items-center justify-center gap-4 p-6">
      <div className="text-center">
        <p className="text-sm font-semibold text-surface-600 mb-1">
          Configure o token do Mapbox
        </p>
        <p className="text-xs text-surface-400">
          Adicione <code className="bg-surface-200 px-1 rounded">VITE_MAPBOX_TOKEN</code> no
          arquivo <code className="bg-surface-200 px-1 rounded">.env</code>
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
        <div>
          <label className="block text-xs font-medium text-surface-500 mb-1">Latitude</label>
          <input
            type="number"
            step="any"
            value={lat}
            onChange={(e) => onUpdate(Number(e.target.value), lng)}
            className="w-full px-3 py-2 border border-surface-300 rounded-lg text-sm focus:outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-500 mb-1">Longitude</label>
          <input
            type="number"
            step="any"
            value={lng}
            onChange={(e) => onUpdate(lat, Number(e.target.value))}
            className="w-full px-3 py-2 border border-surface-300 rounded-lg text-sm focus:outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10"
          />
        </div>
      </div>
    </div>
  );
}