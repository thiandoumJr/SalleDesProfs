import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const classes = ['Classe A', 'Classe B', 'Classe C', 'Classe D','Classe E','Classe F']; // Exemple de liste de classes

const ListeClasses = ({ classesSelected, handleToggleClasseSelected }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sélectionnez les classes :</Text>
      <ScrollView style={styles.scrollView}>
        {classes.map((classe, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.classeButton,
              classesSelected.includes(classe) && styles.selectedClasseButton,
            ]}
            onPress={() => handleToggleClasseSelected(classe)}
          >
            <Text style={styles.classeButtonText}>{classe}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  scrollView: {
    maxHeight: 200, // Hauteur maximale pour afficher la liste des classes
  },
  classeButton: {
    backgroundColor: 'lightgray',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 10,
  },
  selectedClasseButton: {
    backgroundColor: 'gray',
  },
  classeButtonText: {
    color: 'black',
    fontSize: 16,
  },
});

export default ListeClasses;
