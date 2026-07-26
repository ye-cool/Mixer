import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Mixer</Text>
        <Text style={styles.subtitle}>调酒社交平台</Text>
        <Text style={styles.version}>v0.1.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F23',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E94560',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#8A8A9A',
    marginBottom: 24,
  },
  version: {
    fontSize: 14,
    color: '#555566',
  },
});
