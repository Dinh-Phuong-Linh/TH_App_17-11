import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Bai2Screen() {
  const [count, setCount] = useState(0);

  const handlePress = () => {
    setCount((previous) => previous + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bài 2: Đếm số lần nhấn</Text>
      <Text style={styles.counterText}>
        Bạn đã nhấn: <Text style={styles.counterValue}>{count}</Text> lần
      </Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : undefined]}
        onPress={handlePress}>
        <Text style={styles.buttonText}>Nhấn tôi</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f9fafb',
    gap: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  counterText: {
    fontSize: 18,
    color: '#1f2937',
    textAlign: 'center',
  },
  counterValue: {
    fontWeight: '700',
    color: '#2563eb',
  },
  button: {
    minWidth: 160,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 999,
    backgroundColor: '#2563eb',
    shadowColor: '#000000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: '#1d4ed8',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
