import React from 'react'
import { View, StyleSheet, StyleProp, ViewStyle, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'

interface ThemedCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function ThemedCard({ children, style }: ThemedCardProps) {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light

  return <View style={[styles.card, { backgroundColor: theme.uiBackground }, style]}>{children}</View>
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    elevation: 2,
  },
})
