

import L from 'leaflet';

// CSS-based icon for the auto-rickshaw
export const carIcon = new L.DivIcon({
  html: `<div style="background-color: #2563EB; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 7px #000;"></div>`,
  iconSize: [24, 24],
  className: 'car-icon',
});

// CSS-based icon for the student driver's vehicle
export const studentIcon = new L.DivIcon({
  html: `<div style="background-color: #9333EA; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 7px #000;"></div>`,
  iconSize: [24, 24],
  className: 'student-icon', // A different class name for distinction
});

// CSS-based icon for the pickup location
export const startIcon = new L.DivIcon({
  html: `<div style="background-color: #16A34A; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white;"></div>`,
  className: 'waypoint-icon',
  iconSize: [20, 20],
});

// CSS-based icon for the drop-off location
export const endIcon = new L.DivIcon({
  html: `<div style="background-color: #DC2626; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white;"></div>`,
  className: 'waypoint-icon',
  iconSize: [20, 20],
});
