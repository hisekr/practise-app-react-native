import React from 'react'
import { Text, StyleProp, TextStyle } from 'react-native'
import { Colors } from '../constants/Colors'

interface ThemedTextProps {
  children?: React.ReactNode;
  style?: StyleProp<TextStyle>;
  title?: boolean;
}

export default function ThemedText({ children, style, title = false }: ThemedTextProps) {
  const base: TextStyle = { color: Colors.dark.text }
  const titleStyle: TextStyle = title ? { fontSize: 20, fontWeight: '700' } : {}
  return <Text style={[base, titleStyle, style]}>{children}</Text>
}
