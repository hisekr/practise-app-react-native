import React from 'react'
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native'
import { Colors } from '../constants/Colors'

interface ThemedCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function ThemedCard({ children, style }: ThemedCardProps) {
  return <View style={[styles.card, style]}>{children}</View>
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: Colors.light.uiBackground,
		padding: 12,
		borderRadius: 8,
		shadowColor: '#000',
		shadowOpacity: 0.1,
		elevation: 2,
	},
})
