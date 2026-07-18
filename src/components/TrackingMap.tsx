
"use client";

import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";
import { carIcon, studentIcon, startIcon, endIcon } from "@/lib/leaflet-icons"; // Import all icons

interface TrackingMapProps {
  pickup: { lat: number; lon: number };
  drop: { lat: number; lon: number };
  rideType: 'Auto' | 'Student'; // Add rideType prop
}

const TrackingMap: React.FC<TrackingMapProps> = ({ pickup, drop, rideType }) => {
  const mapRef = useRef<L.Map | null>(null);
  const [distance, setDistance] = useState<string | null>(null);
  const [status, setStatus] = useState("Finding route...");

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map("map").setView([pickup.lat, pickup.lon], 13);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const routingControl = L.Routing.control({
      waypoints: [L.latLng(pickup.lat, pickup.lon), L.latLng(drop.lat, drop.lon)],
      routeWhileDragging: false,
      show: false,
      addWaypoints: false,
      createMarker: (i, waypoint) => L.marker(waypoint.latLng, { icon: i === 0 ? startIcon : endIcon }),
    }).addTo(map);

    routingControl.on("routesfound", (e: any) => {
      const routes = e.routes;
      if (!routes || routes.length === 0) {
        setStatus("Could not find a route.");
        return;
      }

      const route = routes[0];
      setDistance((route.summary.totalDistance / 1000).toFixed(2) + " km");

      // Choose the icon based on the rideType
      const vehicleIcon = rideType === 'Student' ? studentIcon : carIcon;
      const vehicleMarker = L.marker(route.coordinates[0], { icon: vehicleIcon }).addTo(map);

      let index = 0;
      const interval = setInterval(() => {
        if (index < route.coordinates.length) {
          vehicleMarker.setLatLng(route.coordinates[index]);
          map.panTo(route.coordinates[index]);

          const progress = (index / (route.coordinates.length - 1)) * 100;
          if (progress < 5) setStatus("On the way to pickup");
          else if (progress >= 5 && progress < 98) setStatus("Trip in progress");
          else setStatus("Nearing destination");
          
          index++;
        } else {
          setStatus("Trip completed");
          clearInterval(interval);
        }
      }, 1000);

      (map as any)._animationInterval = interval;
    });
    
    return () => {
      if ((map as any)._animationInterval) {
        clearInterval((map as any)._animationInterval);
      }
      map.remove();
      mapRef.current = null;
    };
  }, [pickup, drop, rideType]);

  return (
    <div className="relative">
      <div id="map" style={{ height: "400px", width: "100%" }}></div>
      <div className="absolute top-2 left-2 z-[1000] bg-white p-2 rounded-md shadow-md">
        <p><strong>Status:</strong> {status}</p>
        <p><strong>Distance:</strong> {distance || "Calculating..."}</p>
        <p><strong>Ride Type:</strong> {rideType}</p> 
      </div>
    </div>
  );
};

export default TrackingMap;
