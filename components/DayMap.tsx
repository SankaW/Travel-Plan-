import React from 'react';
import { DayPlan } from '../types';

interface DayMapProps {
  day: DayPlan;
}

export const DayMap: React.FC<DayMapProps> = ({ day }) => {
  const apiKey = process.env.API_KEY;
  const hotel = "Hotel Nava, Mexico City";

  // Filter valid locations and exclude the hotel if it appears in the list (to avoid redundancy in waypoints)
  const locations = day.items
    .filter(item => item.locationName && item.locationName !== 'Hotel Nava')
    .map(item => item.locationName);

  if (locations.length === 0) return null;

  // Construct API parameters
  const origin = encodeURIComponent(hotel);
  // Last item is the destination
  const destination = encodeURIComponent(locations[locations.length - 1]);
  // Intermediate items are waypoints
  const waypoints = locations.slice(0, -1).map(l => encodeURIComponent(l)).join('|');

  // Fallback web URL (does not require API key)
  const webUrl = `https://www.google.com/maps/dir/${origin}/${locations.map(l => encodeURIComponent(l)).join('/')}/`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-1">
      <div className="p-4 pb-2 flex justify-between items-center">
        <h3 className="font-serif text-lg font-bold text-mexico-slate flex items-center gap-2">
          <span className="text-mexico-green">🗺️</span> Daily Route Map
        </h3>
        <a 
          href={webUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-mexico-green hover:bg-mexico-green/10 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
        >
          Open in Maps App
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
        </a>
      </div>
      
      <div className="w-full h-[400px] bg-gray-100 rounded-xl overflow-hidden relative group">
        <iframe
          title={`Map for ${day.title}`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${origin}&destination=${destination}&waypoints=${waypoints}&mode=transit`}
          className="w-full h-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="absolute inset-0 pointer-events-none border-4 border-white/50 rounded-xl shadow-inner"></div>
      </div>
      <div className="px-4 py-3 bg-gray-50 text-xs text-gray-500 flex justify-between items-center rounded-b-xl">
         <span>Start: <span className="font-medium text-gray-700">Hotel Nava</span></span>
         <span>Mode: <span className="font-medium text-gray-700">Public Transit</span></span>
      </div>
    </div>
  );
};