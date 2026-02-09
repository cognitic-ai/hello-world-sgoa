import { View } from "react-native";
import SushiMap from "@/components/sushi-map";

export default function IndexRoute() {
  return (
    <View style={{ flex: 1 }}>
      <SushiMap />
    </View>
  );
}
