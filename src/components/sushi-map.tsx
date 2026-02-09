import { Platform } from 'react-native';

// Platform-specific imports
let SushiMapComponent: React.ComponentType<any>;

if (process.env.EXPO_OS === 'web') {
  SushiMapComponent = require('./sushi-map.web').default;
} else {
  SushiMapComponent = require('./sushi-map.native').default;
}

export default function SushiMap() {
  return <SushiMapComponent />;
}