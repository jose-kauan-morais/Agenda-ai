import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function CategoryCard({ title, image }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '45%',
    backgroundColor: '#ddd',
    borderRadius: 10,
    margin: 8,
    padding: 10,
    alignItems: 'center'
  },
  image: {
    width: 80,
    height: 80,
    marginBottom: 10
  },
  text: {
    fontWeight: 'bold'
  }
});