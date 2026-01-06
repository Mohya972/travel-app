import { Stack } from 'expo-router';
import React from 'react'; 6.9k (gzipped: 2.7k)

const Layout = () => {
  return (
    <Stack initialRouteName="SplashScreen">
      <Stack.Screen 
        name="SplashScreen" 
        options={{ headerShown: false, animation: "fade" }} 
      />
    </Stack>
  );
};

export default Layout;
