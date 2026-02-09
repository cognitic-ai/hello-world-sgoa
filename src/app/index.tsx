import { ScrollView, Text, View } from "react-native";
import { useTheme } from "@react-navigation/native";

export default function IndexRoute() {
  const theme = useTheme();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: theme.colors.text,
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          Hello, World! 👋
        </Text>
        <Text
          style={{
            fontSize: 18,
            color: theme.colors.text,
            opacity: 0.7,
            textAlign: "center",
            lineHeight: 24,
          }}
          selectable
        >
          Welcome to your Expo app!{"\n"}
          This is your first step into React Native development.
        </Text>
      </View>
    </ScrollView>
  );
}
