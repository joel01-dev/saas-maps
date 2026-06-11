import React from 'react';

interface MapPickerProps {
  onSelect: (location: { lat: number; lng: number }) => void;
}

export default function MapPicker({ onSelect }: MapPickerProps) {
  const [lat, setLat] = React.useState(-23.5505);
  const [lng, setLng] = React.useState(-46.6333);
  
  const handleSelect = () => {
    onSelect({ lat, lng });
  };
  
  return (
    <div className="border rounded-lg p-4">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">Latitude</label>
          <input
            type="number"
            step="any"
            value={lat}
            onChange={(e) => setLat(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Longitude</label>
          <input
            type="number"
            step="any"
            value={lng}
            onChange={(e) => setLng(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>
      </div>
      <button onClick={handleSelect} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
        Selecionar Localização
      </button>
    </div>
  );
}