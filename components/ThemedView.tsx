import React from 'react'
import { SafeAreaView, View, StyleProp, ViewStyle } from 'react-native'
import { Colors } from '../constants/Colors'

interface ThemedViewProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  safe?: boolean;
}

export default function ThemedView({ children, style, safe = false }: ThemedViewProps) {
  const Container = safe ? SafeAreaView : View
  return (
    <Container style={[{ flex: 1, backgroundColor: Colors.light.background }, style]}>
      {children}
    </Container>
  )
}
