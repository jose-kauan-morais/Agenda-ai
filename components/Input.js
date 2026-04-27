import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../style/theme';

export default function Input({ placeholder, secureTextEntry }) {
  return (
    <TextInput
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      style={styles.input}
      placeholderTextColor="#999"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: '90%',
    backgroundColor: '#F5F5F5',
    padding: 14,
    borderRadius: 12,
    marginVertical: 8
  }
});