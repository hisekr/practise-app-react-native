import React from 'react'
import { Text, StyleProp, TextStyle, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'

interface ThemedTextProps {
  children?: React.ReactNode;
  style?: StyleProp<TextStyle>;
  title?: boolean;
}

export default function ThemedText({ children, style, title = false }: ThemedTextProps) {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light
  
  const base: TextStyle = { color: theme.text }
  const titleStyle: TextStyle = title ? { fontSize: 20, fontWeight: '700', color: theme.title } : {}
  return <Text style={[base, titleStyle, style]}>{children}</Text>
}
