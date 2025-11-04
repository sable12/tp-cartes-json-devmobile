import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';
// export par défaut
export default function CardItem({ title, description, image, url }) {
/**
   * Gère le clic sur le bouton "En savoir plus"
   * Vérifie si l'URL peut être ouverte et l'ouvre dans le navigateur
   */
  const handlePress = () => {
    // Vérifie si une URL est fournie
    if (url) {
        // Vérifie si l'appareil peut ouvrir cette URL
      Linking.canOpenURL(url).then(supported => {
        // Si l'URL est supportée, on l'ouvre
        if (supported) {
          Linking.openURL(url);
        } else {
        // Si l'URL n'est pas supportée, on affiche un message d'erreur
          console.log("Impossible d'ouvrir l'URL: " + url);
        }
      }).catch(err => console.error("Erreur lors de l'ouverture de l'URL: ", err));
    }// Gestion des erreurs lors de l'ouverture de l'URL
  };
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        {/* Bouton cliquable pour en savoir plus */}
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>En savoir plus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3, // ombre Android
  },
  cover: { width: '100%', height: 150 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  desc: { color: '#555', marginBottom: 12 },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },
  buttonText: {
    color: 'white',
    fontWeight: '600'
  }
});
