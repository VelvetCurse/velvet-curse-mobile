import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {AssetsProvider} from './src/context/AssetsContext';
import GameScreen from './src/screens/GameScreen';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0d0d0d"
        translucent
      />
      <AssetsProvider>
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
          <GameScreen />
        </SafeAreaView>
      </AssetsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
  },
});

export default App;
