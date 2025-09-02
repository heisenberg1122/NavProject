import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Image } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const { userName } = route.params || { userName: 'User' };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.logo}
        />
        <Text style={styles.welcome}>Welcome, {userName}!</Text>
        <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, justifyContent: 'center' },
  container: { flex: 1, alignItems: 'center', padding: 20 },
  logo: { width: 100, height: 100, marginTop: 20, },
  welcome: { fontSize: 20, marginBottom: 20 },
});
