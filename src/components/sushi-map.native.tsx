import { View, Text } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { sushiPlaces, SF_CENTER, SushiPlace } from '@/data/sushi-places';
import { useTheme } from '@react-navigation/native';

export default function SushiMapNative() {
  const theme = useTheme();

  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          padding: 16,
          backgroundColor: theme.colors.card,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: theme.colors.text,
            marginBottom: 4,
          }}
        >
          SF Sushi Map 🍣
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: theme.colors.text,
            opacity: 0.7,
          }}
          selectable
        >
          Discover the best sushi places in San Francisco
        </Text>
      </View>

      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: SF_CENTER.latitude,
          longitude: SF_CENTER.longitude,
          latitudeDelta: SF_CENTER.latitudeDelta,
          longitudeDelta: SF_CENTER.longitudeDelta,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
        showsCompass={true}
        showsScale={true}
      >
        {sushiPlaces.map((place: SushiPlace) => (
          <Marker
            key={place.id}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.name}
            description={place.description}
          >
            <Callout style={{ width: 280, padding: 8 }}>
              <View>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: '#333',
                    marginBottom: 8,
                  }}
                >
                  {place.name}
                </Text>

                <View style={{ marginBottom: 4 }}>
                  <Text style={{ fontSize: 14, color: '#555' }}>
                    <Text style={{ fontWeight: '600' }}>Rating: </Text>
                    {'⭐'.repeat(Math.floor(place.rating))} {place.rating}/5
                  </Text>
                </View>

                <View style={{ marginBottom: 4 }}>
                  <Text style={{ fontSize: 14, color: '#555' }}>
                    <Text style={{ fontWeight: '600' }}>Price: </Text>
                    {place.priceRange}
                  </Text>
                </View>

                <View style={{ marginBottom: 8 }}>
                  <Text style={{ fontSize: 14, color: '#555' }}>
                    <Text style={{ fontWeight: '600' }}>Address: </Text>
                    {place.address}
                  </Text>
                </View>

                <Text
                  style={{
                    fontSize: 14,
                    color: '#666',
                    lineHeight: 18,
                    marginBottom: place.phone ? 8 : 0,
                  }}
                >
                  {place.description}
                </Text>

                {place.phone && (
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#555',
                      fontWeight: '600',
                    }}
                    selectable
                  >
                    Phone: {place.phone}
                  </Text>
                )}
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}