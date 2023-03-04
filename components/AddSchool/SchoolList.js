import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const SchoolList = () => {
  const [schools, setSchools] = useState([]);

  const addSchool = (name) => {
    setSchools([...schools, name]);
  };

  const removeSchool = (index) => {
    const newSchools = [...schools];
    newSchools.splice(index, 1);
    setSchools(newSchools);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Liste des écoles:</Text>
      <View style={styles.list}>
        {schools.map((school, index) => (
          <View key={index} style={styles.item}>
            <Text>{school}</Text>
            <TouchableOpacity onPress={() => removeSchool(index)}>
              <Text style={styles.button}>Supprimer</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Entrez le nom de l'école"
          onChangeText={(text) => addSchool(text)}
        />
        <TouchableOpacity onPress={() => addSchool}>
          <Text style={styles.button}>Ajouter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  list: {
    width: '100%',
    paddingHorizontal: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
  },
  button: {
    color: 'red',
    marginLeft: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'black',
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
  },
});

export default SchoolList;
