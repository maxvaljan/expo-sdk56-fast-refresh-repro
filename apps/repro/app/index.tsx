import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const FAST_REFRESH_MARKER = 'Edit this text. Fast Refresh should update it.';

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const renderedAt = useMemo(() => new Date().toLocaleTimeString(), []);

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Expo SDK 56 dev-client repro</Text>
      <Text style={styles.title}>{FAST_REFRESH_MARKER}</Text>
      <Text style={styles.body}>
        Change FAST_REFRESH_MARKER in app/index.tsx while this screen is open.
        The text should update without a full reload.
      </Text>
      <Pressable style={styles.button} onPress={() => setCount((value) => value + 1)}>
        <Text style={styles.buttonText}>Tap count: {count}</Text>
      </Pressable>
      <Text style={styles.meta}>Mounted at {renderedAt}</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f7f9fb',
  },
  eyebrow: {
    marginBottom: 12,
    color: '#526173',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  title: {
    maxWidth: 320,
    color: '#17202a',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 34,
    textAlign: 'center',
  },
  body: {
    maxWidth: 320,
    marginTop: 16,
    color: '#3d4a5c',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  button: {
    minWidth: 150,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    borderRadius: 8,
    backgroundColor: '#1f7a8c',
    paddingHorizontal: 18,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0,
  },
  meta: {
    marginTop: 18,
    color: '#6a7888',
    fontSize: 13,
  },
});
