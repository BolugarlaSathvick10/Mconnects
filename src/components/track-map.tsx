
import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import L, { LatLngExpression, LatLngTuple } from 'leaflet';

// Boundary for Tirupati/Rangampeta region
const bounds: L.LatLngBoundsExpression = [
    [13.55, 79.30], // Southwest
    [13.70, 79.55]  // Northeast
];

interface TrackMapProps {
    pickup: LatLngTuple;
    drop: LatLngTuple;
}

// Fix for default icon issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const TrackMap = ({ pickup, drop }: TrackMapProps) => {
    const mapRef = useRef<L.Map | null>(null);
    const userMarkerRef = useRef<L.Marker | null>(null);
    const [distance, setDistance] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const mapContainer = document.getElementById('map');
        if (!mapContainer || mapRef.current) return;

        // Initialize map
        mapRef.current = L.map(mapContainer, {
            center: pickup,
            zoom: 13,
            maxBounds: bounds
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapRef.current);

        // Add pickup and drop markers
        L.marker(pickup).addTo(mapRef.current).bindPopup('Pickup');
        L.marker(drop).addTo(mapRef.current).bindPopup('Drop');

        // Draw polyline
        const latlngs = [pickup, drop];
        L.polyline(latlngs, { color: 'blue' }).addTo(mapRef.current);

        // Calculate and display distance
        const pickupLatLng = L.latLng(pickup);
        const dropLatLng = L.latLng(drop);
        const calculatedDistance = pickupLatLng.distanceTo(dropLatLng) / 1000; // in km
        setDistance(calculatedDistance);

        // Geolocation
        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const userLatLng: LatLngTuple = [latitude, longitude];

                if (userMarkerRef.current) {
                    userMarkerRef.current.setLatLng(userLatLng);
                } else {
                    const userIcon = L.icon({ iconUrl: '/user-marker.png', iconSize: [25, 41], iconAnchor: [12, 41] });
                    userMarkerRef.current = L.marker(userLatLng, { icon: userIcon }).addTo(mapRef.current!);
                }

                mapRef.current?.panTo(userLatLng);
            },
            (err) => {
                if (err.code === 1) { // PERMISSION_DENIED
                    setError('Location permission denied. Please enable it in your browser settings.');
                }
            }
        );

        // Cleanup
        return () => {
            navigator.geolocation.clearWatch(watchId);
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };

    }, [pickup, drop]);

    return (
        <div id="map" style={{ height: '400px', width: '100%' }}>
            {error && <div style={{ color: 'red', textAlign: 'center', paddingTop: '20px' }}>{error}</div>}
            {distance && (
                <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: 'white', padding: '5px', zIndex: 1000 }}>
                    Distance: {distance.toFixed(2)} km
                </div>
            )}
        </div>
    );
};

export default TrackMap;
