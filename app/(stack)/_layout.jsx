import { Stack } from "expo-router";
import SCREENS from "../../constants/screensConfig";

export default function StackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tab navigator as root */}
      <Stack.Screen name={SCREENS.TABS} options={{ headerShown: false }} />

      {/* Employee pages */}
      <Stack.Screen
        name={SCREENS.EMPLOYEE_LIST.NAME}
        options={{ title: SCREENS.EMPLOYEE_LIST.TITLE }}
      />
      <Stack.Screen
        name={SCREENS.EMPLOYEE_DETAILS.NAME}
        options={{ title: SCREENS.EMPLOYEE_DETAILS.TITLE }}
      />

      {/* Fallback */}
      {/* <Stack.Screen name={SCREENS.NOTFOUND} /> */}
    </Stack>
  );
}
