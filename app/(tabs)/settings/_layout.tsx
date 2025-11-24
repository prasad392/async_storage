import { Stack } from "expo-router"

export default function SettingsLayout() {
  return (
    <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index" options={{title: 'settings'}}/>
        <Stack.Screen name="darkmode" options={{title: 'darkmode'}}/>
        <Stack.Screen name="animatedinput" options={{title: 'darkmode'}}/>
    </Stack>
  )
}