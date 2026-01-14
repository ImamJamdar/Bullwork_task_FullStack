import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView = ({ lat, lng }) => {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);

    useEffect(() => {
        if (!mapRef.current) return;

        // Initialize map
        if (!mapInstanceRef.current) {
            mapInstanceRef.current = L.map(mapRef.current).setView([lat, lng], 13);

            // Add tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mapInstanceRef.current);

            // Add marker
            L.marker([lat, lng])
                .addTo(mapInstanceRef.current)
                .bindPopup(`Vehicle Location<br/>Lat: ${lat.toFixed(4)}<br/>Lng: ${lng.toFixed(4)}`)
                .openPopup();
        } else {
            // Update existing map
            mapInstanceRef.current.setView([lat, lng], 13);
            mapInstanceRef.current.eachLayer((layer) => {
                if (layer instanceof L.Marker) {
                    layer.setLatLng([lat, lng]);
                    layer.setPopupContent(`Vehicle Location<br/>Lat: ${lat.toFixed(4)}<br/>Lng: ${lng.toFixed(4)}`);
                }
            });
        }

        // Cleanup
        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [lat, lng]);

    return (
        <div className="bg-white p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4">GPS Location</h4>
            <div
                ref={mapRef}
                className="h-[250px] rounded overflow-hidden border border-gray-200"
                style={{ zIndex: 1 }}
            />
            <div className="mt-2 text-xs text-gray-600">
                <p>📍 Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}</p>
                <p className="text-green-600">✓ Interactive map with zoom and pan controls</p>
            </div>
        </div>
    );
};

export default MapView;
