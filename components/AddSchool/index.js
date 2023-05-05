import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import styles from './styles';
import { registerEcole } from '../../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useAsyncStorage } from '@react-native-async-storage/async-storage';


const AddSchool = ({ id, token, ecoles }) => {
  const [schools, setSchools] = useState([]);
  const [newSchool, setNewSchool] = useState('');
  const [aliases, setAliases] = useState(''); // Ajout du state pour aliases
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    setSchools(ecoles.map((ecole) => ecole.nom));
  }, [ecoles]);

  const handleAddSchool = async () => {
    if (newSchool.trim()) {
      try {
        const { getItem } = useAsyncStorage('token');
        const tokenObject = await getItem();
        const accessToken = JSON.parse(tokenObject).token ;
        const response = await registerEcole(newSchool, aliases, accessToken); // Appel à la fonction registerEcole avec les arguments newSchool, aliases et token
        const updatedSchools = [...schools, response.nom]; // Ajout de la nouvelle école à la liste des écoles
        setSchools(updatedSchools);
        setNewSchool('');
        setAliases('');
        setIsModalVisible(false);
      } catch (error) {
        console.error(error);
      }
    }
  };


  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <FontAwesome5 name="chalkboard-teacher" style={styles.headerIcon} />
          <Text style={styles.headerText}>Enseigne a :</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={toggleModal}>
          <FontAwesome5 name="plus" style={styles.addIcon} />
        </TouchableOpacity>
      </View>
      {schools.length === 0 ? (
        <Text style={styles.emptyListText}>Données vides</Text>
      ) : (
        <View style={styles.schoolsContainer}>
          {schools.map((school, index) => (
            <View style={styles.schoolItem} key={index}>
              <Text style={styles.schoolName}>{school}</Text>
            </View>
          ))}
        </View>
      )}
      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Ajouter une école</Text>
            <TextInput
              style={styles.input}
              value={newSchool}
              onChangeText={(text) => setNewSchool(text)}
              placeholder="Nom de l'école"
            />
            <TextInput
              style={styles.input}
              value={aliases}
              onChangeText={(text) => setAliases(text)}
              placeholder="Aliases de l'école"
            />
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.button} onPress={toggleModal}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleAddSchool}>
                <Text style={styles.buttonText}>Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default AddSchool;
