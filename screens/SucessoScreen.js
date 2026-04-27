import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Button from '../components/Button';

export default function SucessoScreen({ navigation }) {

  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>

      {/* Ícone animado */}
      <Animated.View style={[styles.circle, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.check}>✓</Text>
      </Animated.View>

      <Text style={styles.title}>Cadastro realizado!</Text>
      <Text style={styles.subtitle}>Agora você já pode usar o app 🎉</Text>

      <Button 
        title="Ir para Home"
        onPress={() => navigation.replace('Home')}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#0A1A44',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },

  check: {
    color: '#fff',
    fontSize: 50,
    fontWeight: 'bold'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10
  },

  subtitle: {
    color: '#666',
    marginBottom: 30
  }
});