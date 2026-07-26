import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  seconds: number;
  onComplete: () => void;
}

export default function TimerButton({ seconds, onComplete }: Props) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            onComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const handlePress = () => {
    if (remaining === 0) {
      setRemaining(seconds);
      setRunning(false);
    } else {
      setRunning(!running);
    }
  };

  const progress = remaining / seconds;

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <Text style={styles.icon}>⏱</Text>
      <View style={styles.info}>
        <Text style={styles.time}>{remaining}s</Text>
        <View style={styles.bar}>
          <View style={[styles.fill, { width: `${progress * 100}%`, backgroundColor: running ? '#4ADE80' : '#E94560' }]} />
        </View>
      </View>
      <Text style={styles.action}>
        {remaining === 0 ? '↺' : running ? '⏸' : '▶'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  icon: { fontSize: 22, marginRight: 12 },
  info: { flex: 1 },
  time: { fontSize: 24, fontWeight: '700', color: '#FFF', marginBottom: 4 },
  bar: { height: 4, backgroundColor: '#0F0F23', borderRadius: 2, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 2 },
  action: { fontSize: 24, color: '#FFF', paddingLeft: 12 },
});
