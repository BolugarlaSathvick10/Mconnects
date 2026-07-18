
"use client";

import React, { useState, useCallback } from 'react';
import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { debounce, isWithinRadius } from '@/lib/utils'; // Import the new validation function

interface LocationSearchInputProps {
  id: string;
  label: string;
  onLocationSelect: (coords: { lat: number; lon: number }, name: string) => void;
}

const LocationSearchInput: React.FC<LocationSearchInputProps> = ({ id, label, onLocationSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null); // State to hold error messages

  const fetchGeocodingData = async (searchQuery: string) => {
    if (searchQuery.length < 3) {
      setResults([]);
      return;
    }

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${searchQuery}&countrycodes=in&limit=5`
      );
      const data = await response.json();
      setResults(data);
      setError(null); // Clear previous errors
    } catch (err) {
      setError("Failed to fetch locations. Please check your connection.");
      console.error(err);
    }
  };

  const debouncedFetch = useCallback(debounce(fetchGeocodingData, 300), []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedFetch(value);
  };

  const handleResultClick = (result: any) => {
    const coords = {
      lat: parseFloat(result.lat),
      lon: parseFloat(result.lon),
    };

    // Validate if the selected location is within the allowed radius
    if (isWithinRadius(coords)) {
      setQuery(result.display_name);
      onLocationSelect(coords, result.display_name);
      setResults([]);
      setError(null); // Clear error on successful selection
    } else {
      // If outside the radius, show an error and do not select the location
      setError("Please select a location within 50 km of Tirupati.");
      setResults([]); // Hide the dropdown
    }
  };

  return (
    <div className="space-y-2 relative">
      <Label htmlFor={id}>
        <MapPin className="inline-block mr-2 h-4 w-4" />
        {label}
      </Label>
      <Input
        id={id}
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder={`Enter ${label}`}
        required
      />
      {/* Display error message if it exists */}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

      {/* Display search results as a dropdown */}
      {results.length > 0 && (
        <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1">
          {results.map((result) => (
            <li
              key={result.place_id}
              onClick={() => handleResultClick(result)}
              className="p-2 cursor-pointer hover:bg-gray-100"
            >
              {result.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationSearchInput;
