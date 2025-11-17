import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Bai4Screen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bài 4</Text>
      <Text style={styles.description}>
        Nội dung bài 4 sẽ được cập nhật tại đây.
      </Text>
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
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#111827',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
  },
});
