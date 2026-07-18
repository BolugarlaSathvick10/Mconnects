
"use client"
import React, { useRef, useEffect, useState } from 'react';
import maplibregl, { Map, Marker, LngLatLike } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const MapComponent: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<Map | null>(null);
    const pickupMarker = useRef<Marker | null>(null);
    const dropMarker = useRef<Marker | null>(null);
    const userMarker = useRef<Marker | null>(null);

    const [pickup, setPickup] = useState<LngLatLike | null>(null);
    const [drop, setDrop] = useState<LngLatLike | null>(null);
    const [distance, setDistance] = useState<number | null>(null);
    const [isTracking, setIsTracking] = useState<boolean>(false);
    const watchId = useRef<number | null>(null);

    const apiKey = 'RWjhXDrAZcE2ghouAmFF'; // It's better to use an environment variable for this
    const tirupatiCenter: LngLatLike = [79.4194, 13.6288];
    const bounds: [LngLatLike, LngLatLike] = [
        [79.30, 13.55], // Southwest
        [79.55, 13.70]  // Northeast
    ];

    // Initialize map
    useEffect(() => {
        if (map.current || !mapContainer.current) return;

        map.current = new Map({
            container: mapContainer.current,
            style: `https://api.maptiler.com/maps/streets/style.json?key=${apiKey}`,
            center: tirupatiCenter,
            zoom: 12,
            maxBounds: bounds
        });

        map.current.on('click', (e) => {
            if (isTracking) return; // Disable setting pickup/drop while tracking
            const coords: LngLatLike = [e.lngLat.lng, e.lngLat.lat];
            if (!pickup) {
                setPickup(coords);
            } else if (!drop) {
                setDrop(coords);
            }
        });

        // Add route source and layer once
        map.current.on('load', () => {
            map.current?.addSource('route', {
                type: 'geojson',
                data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } }
            });
            map.current?.addLayer({
                id: 'route',
                type: 'line',
                source: 'route',
                layout: { 'line-join': 'round', 'line-cap': 'round' },
                paint: { 'line-color': '#888', 'line-width': 8 }
            });
        });

        return () => {
            stopTracking();
            map.current?.remove();
        };
    }, []);

    // Handle pickup and drop markers and route fetching
    useEffect(() => {
        if (!map.current) return;

        // Manage pickup marker
        if (pickup && !pickupMarker.current) {
            pickupMarker.current = new Marker({ color: "#00FF00" }).setLngLat(pickup).addTo(map.current);
        } else if (pickup && pickupMarker.current) {
            pickupMarker.current.setLngLat(pickup);
        } else if (!pickup && pickupMarker.current) {
            pickupMarker.current.remove();
            pickupMarker.current = null;
        }

        // Manage drop marker
        if (drop && !dropMarker.current) {
            dropMarker.current = new Marker({ color: "#FF0000" }).setLngLat(drop).addTo(map.current);
        } else if (drop && dropMarker.current) {
            dropMarker.current.setLngLat(drop);
        } else if (!drop && dropMarker.current) {
            dropMarker.current.remove();
            dropMarker.current = null;
        }
        
        // Update route
        if (pickup && drop) {
            fetchRoute(pickup, drop);
        } else {
            const source = map.current.getSource('route') as maplibregl.GeoJSONSource;
            if (source) {
                source.setData({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } });
            }
            setDistance(null);
        }

    }, [pickup, drop]);

    const fetchRoute = async (start: LngLatLike, end: LngLatLike) => {
        try {
            const startCoords = maplibregl.LngLat.convert(start).toArray().join(',');
            const endCoords = maplibregl.LngLat.convert(end).toArray().join(',');

            const response = await fetch(`https://api.maptiler.com/directions/v1/driving/${startCoords};${endCoords}?geometries=geojson&key=${apiKey}`);
            const data = await response.json();
            if (data.routes && data.routes.length > 0) {
                const route = data.routes[0];
                setDistance(route.distance / 1000); // meters to km
                const source = map.current?.getSource('route') as maplibregl.GeoJSONSource;
                if (source) {
                    source.setData({ type: 'Feature', properties: {}, geometry: route.geometry });
                }
            }
        } catch (error) {
            console.error("Error fetching route:", error);
        }
    };
    
    const handleReset = () => {
        setPickup(null);
        setDrop(null);
    };

    const startTracking = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by this browser.");
            return;
        }
        watchId.current = navigator.geolocation.watchPosition(
            (position) => {
                const userLocation: LngLatLike = [position.coords.longitude, position.coords.latitude];
                if (map.current) {
                    if (userMarker.current) {
                        userMarker.current.setLngLat(userLocation);
                    } else {
                        userMarker.current = new Marker({ color: '#0000FF' }).setLngLat(userLocation).addTo(map.current);
                    }
                    map.current.flyTo({ center: userLocation, zoom: 15 });
                }
            },
            (error) => {
                console.error("Error getting user location:", error);
                alert("Could not get your location. Please enable location services.");
                setIsTracking(false);
            },
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    };

    const stopTracking = () => {
        if (watchId.current) {
            navigator.geolocation.clearWatch(watchId.current);
            watchId.current = null;
        }
        if (userMarker.current) {
            userMarker.current.remove();
            userMarker.current = null;
        }
    };

    const toggleTracking = () => {
        const nextIsTracking = !isTracking;
        setIsTracking(nextIsTracking);
        if (nextIsTracking) {
            handleReset(); // Clear pickup/drop when starting tracking
            startTracking();
        } else {
            stopTracking();
        }
    };

    return (
        <div>
            <div ref={mapContainer} style={{ width: '100%', height: 'calc(100vh - 100px)' }} />
            <div style={{ padding: '10px', background: '#fff', textAlign: 'center' }}>
                { !isTracking && !pickup && <p>Select a pickup location on the map.</p>}
                { !isTracking && pickup && !drop && <p>Select a drop location on the map.</p>}
                {pickup && drop && (
                    <div>
                        <p>Pickup: {Array.isArray(pickup) ? `${pickup[1].toFixed(4)}, ${pickup[0].toFixed(4)}` : ''}</p>
                        <p>Drop: {Array.isArray(drop) ? `${drop[1].toFixed(4)}, ${drop[0].toFixed(4)}` : ''}</p>
                        {distance && <p>Distance: {distance.toFixed(2)} km</p>}
                    </div>
                )}
                 <button onClick={handleReset} style={{ padding: '10px 20px', margin: '5px', cursor: 'pointer' }} disabled={isTracking}>Reset</button>
                <button onClick={toggleTracking} style={{ padding: '10px 20px', margin: '5px', cursor: 'pointer' }}>
                    {isTracking ? 'Stop Tracking' : 'Track My Location'}
                </button>
            </div>
        </div>
    );
};

export default MapComponent;
