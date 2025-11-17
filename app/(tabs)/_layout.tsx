import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="bai1"
        options={{
          title: 'Bài 1',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="1.circle.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="bai2"
        options={{
          title: 'Bài 2',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="2.circle.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="bai3"
        options={{
          title: 'Bài 3',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="3.circle.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="bai4"
        options={{
          title: 'Bài 4',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="4.circle.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
