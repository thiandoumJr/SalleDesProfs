import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import styles from './styles';
import { updateProfesseur } from '../../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddSchool = ({ id, token, ecoles }) => {
  const [schools, setSchools] = useState([]);
  const [newSchool, setNewSchool] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    setSchools(Object.values(ecoles).map((ecole) => ecole.nom));
  }, [ecoles]);

  const handleAddSchool = async () => {
    if (newSchool.trim()) {
      const updatedSchools = [...schools, newSchool];
      setSchools(updatedSchools);
      setNewSchool('');
      setIsModalVisible(false);
      try {
        const updatedData = { ecole_nom: newSchool };
        await updateProfesseur(id, token, updatedData);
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
