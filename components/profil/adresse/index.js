import React, { useState,useEffect } from 'react';
import { View, TextInput, StyleSheet, Modal, Text, TouchableOpacity } from 'react-native';
import { updateProfesseur } from '../../../api/api';
const Adresse = (id, accessToken, adresse) => {
    const [region, setRegion] = useState('');
    const [ville, setVille] = useState('');
    const [adresseP, setAdresseP] = useState(id.adresse);
    const [quartier, setQuartier] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    useEffect(() => {
        if (id.adresse) {
          const [r, v, q1, q2] = id.adresse.split(' ');
          setRegion(r || '');
          setVille(v || '');
          setQuartier(`${q1 || ''} ${q2 || ''}`);
        }
      }, [id.adresse]);
  
    useEffect(() => {
      const newAdresse = region + ' ' + ville + ' ' + quartier;
      setAdresseP(newAdresse);
    }, [region, ville, quartier]);
  
    const handleFieldPress = () => {
      setModalVisible(true);
      console.log('id',id.id);
    };
  
    const handleModalSave = async (text) => {
      setModalVisible(false);
  
  
      const updatedData = {
        adresse: adresseP 
      };
  
      try {
        const response = await updateProfesseur(id.id, id.accessToken, updatedData);
        console.log('Professeur mis à jour :', response);
        // Afficher un message à l'utilisateur pour confirmer que la mise à jour a été effectuée avec succès
      } catch (error) {
        console.error(error);
      }
    };
  
  
    return (
        <View style={styles.container}>
          <TouchableOpacity onPress={() => handleFieldPress()}>
            <TextInput
              style={styles.input}
              placeholder="Région"
              value={region}
              onChangeText={(text) => setRegion(text)}
              editable={false}
            />
            <TextInput
              style={styles.input}
              placeholder="Ville"
              value={ville}
              onChangeText={(text) => setVille(text)}
              editable={false}
            />
            <TextInput
              style={styles.input}
              placeholder="Quartier"
              value={quartier}
              onChangeText={(text) => setQuartier(text)}
              editable={false}
            />
          </TouchableOpacity>
          <Modal
            visible={modalVisible}
            animationType="slide"
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Modifier les champs</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Région"
                  value={region}
                  onChangeText={(text) => setRegion(text)}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Ville"
                  value={ville}
                  onChangeText={(text) => setVille(text)}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Quartier"
                  value={quartier}
                  onChangeText={(text) => setQuartier(text)}
                />
                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={[styles.button, styles.cancelButton]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={[styles.buttonText, styles.cancelButtonText]}>Annuler</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.saveButton]}
                    onPress={() => handleModalSave({ region, ville, quartier })}
                  >
                    <Text style={[styles.buttonText, styles.saveButtonText]}>Enregistrer</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      );
};


const styles = StyleSheet.create({
        container: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
          flexDirection:'column'

        },
        input: {
          width: '100%',
          height: 40,
          marginVertical: 10,
          padding: 10,
          borderWidth: 1,
          borderRadius: 5,
          backgroundColor: 'white',
        },
        modalContainer: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
        },
        modalContent: {
          backgroundColor: 'white',
          borderRadius: 10,
          padding: 20,
          alignItems: 'center',
          width: '80%',
        },
        modalTitle: {
          fontSize: 20,
          fontWeight: 'bold',
          marginBottom: 20,
        },
        modalInput: {
          width: '100%',
          height: 40,
          marginVertical: 10,
          padding: 10,
          borderWidth: 1,
          borderRadius: 5,
        },
        buttonContainer: {
          flexDirection: 'row',
          justifyContent: 'space-around',
          width: '100%',
          marginTop: 20,
        },
        button: {
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 5,
          borderWidth: 1,
        },
        saveButton: {
          backgroundColor: 'green',
          borderColor: 'green',
        },
        cancelButton: {
          backgroundColor: 'gray',
          borderColor: 'gray',
        },
        buttonText: {
          fontWeight: 'bold',
        },
        saveButtonText: {
          color: 'white',
        },
        cancelButtonText: {
          color: 'white',
        },
      
  });

  export default Adresse;