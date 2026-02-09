import React from 'react'
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native'

interface ThemedLogoProps {
  text?: string;
  style?: StyleProp<ViewStyle>;
}

export default function ThemedLogo({ text = 'App', style }: ThemedLogoProps) {
  return (
    <View style={[styles.wrap, style]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
	wrap: { padding: 8 },
	text: { fontSize: 20, fontWeight: '700' },
})
