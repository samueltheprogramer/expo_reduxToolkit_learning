// App.js
import * as React from 'react';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { Assets as NavigationAssets } from '@react-navigation/elements';
import { Asset } from 'expo-asset';
import * as SplashScreen from 'expo-splash-screen';
import  Navigation  from './navigation';
import { Provider } from 'react-redux';
import { store } from './redux/store';

SplashScreen.preventAutoHideAsync(); // keep splash until ready

export function App() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;

  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await Asset.loadAsync([
          ...NavigationAssets,
          require('./assets/newspaper.png'),
          require('./assets/bell.png'),
        ]);
      } finally {
        if (mounted) setReady(true);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (!ready) return null; // keep splash while assets load

  return (
    <Provider  store={store}>
    <Navigation
      theme={theme}
      linking={{
        enabled: true,               // use boolean, not "auto"
        prefixes: ['helloworld://'], // match your app scheme
        // config: { /* add paths here later if needed */ },
      }}
      onReady={() => {
        SplashScreen.hideAsync();
      }}
        
      />
      </Provider>
  );
}
