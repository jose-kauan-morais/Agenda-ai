import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { COLORS } from '../style/theme';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>AGENDA.AÍ</Text>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        <Text style={styles.title}>Entrar</Text>

        <Input placeholder="E-mail" />
        <Input placeholder="Senha" secureTextEntry />

        <Button title="Entrar" onPress={() => navigation.navigate('Home')} />
        <Button title="Criar Conta" onPress={() => navigation.navigate('Cadastro')} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  header: {
    backgroundColor: COLORS.primary,
    height: 180,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },

  logo: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold'
  },

  form: {
    marginTop: -40,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 5,
    alignItems: 'center'
  },

  title: {
    fontSize: 22,
    marginBottom: 15,
    fontWeight: 'bold'
  }
});