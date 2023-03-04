import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import styles from './styles';

const AddSchool = () => {
  const [schools, setSchools] = useState(['Seydou Nourou Tall','Lycee de la Fosse','Birago Diop']);
  const [newSchool, setNewSchool] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleAddSchool = () => {
    if (newSchool.trim()) {
      setSchools([...schools, newSchool]);
      setNewSchool('');
      setIsModalVisible(false);
    }
  };

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  return (
    <View style={styles.container}>
         <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <FontAwesome5 name='chalkboard-teacher' style={styles.headerIcon} />
                <Text style={styles.headerText}>Enseigne a :</Text>
            </View>
            <TouchableOpacity style={styles.addButton} onPress={toggleModal}>
                <FontAwesome5 name='plus' style={styles.addIcon} />
            </TouchableOpacity>
        </View>
    {/* ici on a la liste des ecoles ajouter */}
        <View style={styles.schoolsContainer}>
            {schools.map((school, index) => (
                <View style={styles.schoolItem} key={index}>
                    <Text style={styles.schoolName}>{school}</Text>
                </View>
            ))}
        </View>
      {/* <SchoolList schools={schools} onDeleteSchool={handleDeleteSchool} /> */}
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
