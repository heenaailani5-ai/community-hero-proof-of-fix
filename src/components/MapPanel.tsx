import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { AuditIssue } from '../types';

interface MapPanelProps {
  issues: AuditIssue[];
}

const getMarkerColor = (risk: string) => {
  if (typeof risk === 'string') {
    if (risk.includes('High')) return '#ef4444'; // red-500
    if (risk.includes('Medium')) return '#eab308'; // yellow-500
  }
  return '#22c55e'; // green-500
};

const createCustomIcon = (risk: string) => {
  const color = getMarkerColor(risk);
  return L.divIcon({
    className: 'bg-transparent border-none',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  const mounted = React.useRef(false);

  useEffect(() => {
    // Invalidate size in case of flexbox/grid layout delays
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    
    const size = map.getSize();
    if (size.x > 0 && size.y > 0) {
      map.flyTo(center, 13, { duration: 1.5 });
    } else {
      map.setView(center, 13);
    }
  }, [center, map]);

  return null;
}

export function MapPanel({ issues }: MapPanelProps) {
  const defaultCenter: [number, number] = [28.6139, 77.2090]; // Delhi/NCR
  const latestIssue = issues[issues.length - 1];
  
  const safeLat = (val: any) => typeof val === 'number' && !isNaN(val) ? val : defaultCenter[0];
  const safeLng = (val: any) => typeof val === 'number' && !isNaN(val) ? val : defaultCenter[1];

  const center = latestIssue ? [safeLat(latestIssue.lat), safeLng(latestIssue.lng)] as [number, number] : defaultCenter;

  return (
    <div className="w-full h-full relative z-0 bg-[#07090e]">
      <MapContainer center={center} zoom={11} scrollWheelZoom={true} className="w-full h-full z-0">
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <MapController center={center} />
        {issues.map((issue) => (
          <Marker 
            key={issue.id} 
            position={[safeLat(issue.lat), safeLng(issue.lng)]} 
            icon={createCustomIcon(issue.risk_assessment || 'Low')}
          >
            <Popup className="rounded-lg">
              <div className="max-w-[200px] flex flex-col gap-1 p-1">
                <img src={issue.imagePreviewUrl} alt="Issue" className="w-full h-24 object-cover rounded-md mb-2" />
                <h4 className="font-semibold text-slate-800 text-sm leading-tight">{issue.category}</h4>
                <p className="text-xs text-slate-600 font-medium">{issue.subcategory}</p>
                
                {/* LOCATION BADGE: Displays the AI-inferred city name in the card layout */}
                <div className="text-[11px] text-blue-600 font-semibold flex items-center gap-1 mt-0.5">
                  📍 {issue.estimated_city || 'Detected Zone'}
                </div>
                
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-200 text-xs">
                  <span className="font-semibold text-slate-700">Est. Cost:</span>
                  <span className="text-emerald-600 font-bold">₹{issue.estimated_repair_cost_inr.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between flex-col gap-1 mt-1 text-xs">
                  <span className="text-slate-500 line-clamp-3 italic" title={issue.risk_justification}>
                    "{issue.risk_justification}"
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}