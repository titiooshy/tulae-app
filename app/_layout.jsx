import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
  screenOptions={{
      headerStyle: { backgroundColor: '#ADD8E6',},
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold',},
      contentStyle: {backgroundColor: '#fff',}
    }}
  />
  );
}
