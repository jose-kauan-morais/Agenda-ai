import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>AGENDA.AÍ</Text>
        <Text style={styles.menu}>☰</Text>
      </View>

      {/* TEXTO */}
      <Text style={styles.welcome}>Bem vindo, Kauan!</Text>
      <Text style={styles.subtitle}>
        Agendamento online para cada tipo de negócio
      </Text>

      {/* CARDS */}
      <View style={styles.grid}>

        <TouchableOpacity style={styles.card}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1940/1940922.png' }}
            style={styles.image}
          />
          <Text style={styles.cardText}>Beleza</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1048/1048953.png' }}
            style={styles.image}
          />
          <Text style={styles.cardText}>Fitness</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png' }}
            style={styles.image}
          />
          <Text style={styles.cardText}>Saúde</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135755.png' }}
            style={styles.image}
          />
          <Text style={styles.cardText}>Educação</Text>
        </TouchableOpacity>

      </View>

      {/* BOX INFERIOR */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Comece a crescer com o AGENDA.AÍ. 
          Simplifique o agendamento online e organize sua agenda.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },

  header: {
    backgroundColor: '#0A1A44',
    height: 140,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 40
  },

  logo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold'
  },

  menu: {
    color: '#fff',
    fontSize: 24
  },

  welcome: {
    fontSize: 18,
    marginTop: 20,
    marginLeft: 20,
    fontWeight: 'bold'
  },

  subtitle: {
    marginLeft: 20,
    color: '#555',
    marginBottom: 10
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },

  card: {
    width: '40%',
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    margin: 10,
    padding: 15,
    alignItems: 'center'
  },

  image: {
    width: 70,
    height: 70,
    marginBottom: 10
  },

  cardText: {
    fontWeight: 'bold'
  },

  infoBox: {
    backgroundColor: '#0A1A44',
    margin: 20,
    padding: 15,
    borderRadius: 12
  },

  infoText: {
    color: '#fff',
    textAlign: 'center'
  }
});