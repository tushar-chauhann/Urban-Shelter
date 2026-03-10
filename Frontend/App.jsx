import React, { useCallback } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import * as SplashScreen from 'expo-splash-screen';
import { View } from 'react-native';
import store from './src/store';
import AppNavigator from './src/nav/AppNavigator';
import { useAppFonts } from './src/components/Common/Fonts';

// Keep splash screen visible until fonts load
SplashScreen.preventAutoHideAsync();

import { ThemeProvider } from './src/context/ThemeContext';
import { loadSavedItems } from './src/store/slices/savedSlice';

export default function App() {
  const fontsLoaded = useAppFonts();

  React.useEffect(() => {
    store.dispatch(loadSavedItems());
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // or a custom loading component
  }

  return (
    <Provider store={store}>
      <ThemeProvider>
        <SafeAreaProvider>
          <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
            <AppNavigator />
          </View>
        </SafeAreaProvider>
      </ThemeProvider>
    </Provider>
  );
}