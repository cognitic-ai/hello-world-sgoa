import { useEffect, useRef } from 'react';
import { View, Text } from 'react-native';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { sushiPlaces, SF_CENTER, SushiPlace } from '@/data/sushi-places';

// Fix default markers for Metro bundler
L.Icon.Default.mergeOptions({
  imagePath: '',
  iconUrl: require('leaflet/dist/images/marker-icon.png').uri || require('leaflet/dist/images/marker-icon.png'),
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png').uri || require('leaflet/dist/images/marker-icon-2x.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png').uri || require('leaflet/dist/images/marker-shadow.png'),
});

export default function SushiMapWeb() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create map
    const map = L.map(mapRef.current).setView(
      [SF_CENTER.latitude, SF_CENTER.longitude],
      12
    );

    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add markers for each sushi place
    sushiPlaces.forEach((place: SushiPlace) => {
      const marker = L.marker([place.latitude, place.longitude]).addTo(map);

      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; color: #333;">${place.name}</h3>
          <div style="margin-bottom: 4px;">
            <strong>Rating:</strong> ${'⭐'.repeat(Math.floor(place.rating))} ${place.rating}/5
          </div>
          <div style="margin-bottom: 4px;">
            <strong>Price:</strong> ${place.priceRange}
          </div>
          <div style="margin-bottom: 8px;">
            <strong>Address:</strong> ${place.address}
          </div>
          <p style="margin: 0; font-size: 14px; color: #666;">${place.description}</p>
          ${place.phone ? `<div style="margin-top: 8px;"><strong>Phone:</strong> ${place.phone}</div>` : ''}
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          padding: 16,
          backgroundColor: '#f8f9fa',
          borderBottomWidth: 1,
          borderBottomColor: '#e9ecef',
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#333',
            marginBottom: 4,
          }}
        >
          SF Sushi Map 🍣
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: '#666',
          }}
          selectable
        >
          Discover the best sushi places in San Francisco
        </Text>
      </View>
      <div
        ref={mapRef}
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          minHeight: 400,
        }}
      />
    </View>
  );
}