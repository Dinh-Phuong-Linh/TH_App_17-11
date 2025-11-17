import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function Bai1Screen() {
	const [inputValue, setInputValue] = useState('');

	const displayText = inputValue.length > 0 ? inputValue : 'Chưa có nội dung';

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Bài 1: Hiển thị nội dung nhập</Text>
			<TextInput
				style={styles.input}
				placeholder="Nhập nội dung..."
				value={inputValue}
				onChangeText={setInputValue}
				placeholderTextColor="#9ca3af"
			/>
			<View style={styles.previewContainer}>
				<Text style={styles.previewLabel}>Nội dung đang nhập:</Text>
				<Text style={styles.previewValue}>{displayText}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 24,
		paddingVertical: 32,
		backgroundColor: '#f9fafb',
		justifyContent: 'center',
		gap: 24,
	},
	title: {
		fontSize: 20,
		fontWeight: '600',
		marginBottom: 16,
		color: '#111827',
		textAlign: 'center',
	},
	input: {
		borderWidth: 1,
		borderColor: '#d1d5db',
		borderRadius: 12,
		paddingHorizontal: 16,
		paddingVertical: 12,
		fontSize: 16,
		backgroundColor: '#ffffff',
		color: '#111827',
	},
	previewContainer: {
		marginTop: 24,
		padding: 16,
		borderRadius: 12,
		backgroundColor: '#ffffff',
		borderWidth: 1,
		borderColor: '#e5e7eb',
	},
	previewLabel: {
		fontSize: 16,
		fontWeight: '500',
		marginBottom: 8,
		color: '#1f2937',
	},
	previewValue: {
		fontSize: 18,
		color: '#111827',
	},
});
