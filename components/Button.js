import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../style/theme';

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    width: '90%',
    alignItems: 'center',
    marginTop: 10,
    elevation: 4
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }
});