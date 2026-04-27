import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';

export default function CadastroScreen({ navigation }) {
  return (
    <View style={styles.container}>
        
      <Text style={styles.title}>Criar Conta</Text>

      <Input placeholder="Nome" />
      <Input placeholder="Email" />
      <Input placeholder="Telefone" />
      <Input placeholder="Senha" secureTextEntry />

      <Button 
  title="Cadastrar" 
  onPress={() => navigation.navigate('Sucesso')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginTop: 50
  },
  title: {
    fontSize: 22,
    marginBottom: 20
  }
});