import React from 'react'
import { TouchableOpacity, Text, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native'
import { Colors } from '../constants/Colors'

interface ThemedButtonProps {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function ThemedButton({ title, onPress, style }: ThemedButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, style]}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
	btn: {
		backgroundColor: Colors.primary,
		padding: 12,
		borderRadius: 8,
		alignItems: 'center',
	},
	text: {
		color: '#fff',
		fontWeight: '600',
	},
})
