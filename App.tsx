import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <Image
          source={{
              uri : 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
          }}
          style={styles.image}
        />
        <Text>Fizza Dominic khokhar</Text>
        <Text>SP23-BSCS-0029</Text>
        <View style={styles.buttonContainer}>
          <Button title="Follow" onPress={() => alert('Followed!')} />
          <Button title="Message" onPress={() => alert('Message sent!')} />
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 100,
  },
  buttonContainer: {
    marginTop: 20,
    justifyContent: 'center',
    gap: 10,
    flexDirection: 'row',
    width: '100%',
  },
});

export default App;
