import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal, Text, TouchableOpacity, Picker } from 'react-native';

const Adresse = () => {
  const [region, setRegion] = useState('');
  const [ville, setVille] = useState('');
  const [adresseP, setAdresseP] = useState('');
  const [quartier, setQuartier] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const newAdresse = `${region} ${ville} ${quartier}`;
    setAdresseP(newAdresse);
  }, [region, ville, quartier]);

  const handleFieldPress = () => {
    setModalVisible(true);
  };

  const handleModalSave = () => {
    setModalVisible(false);

    // Mettre à jour l'adresse dans la base de données avec les valeurs de region, ville et quartier
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => handleFieldPress()}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Région</Text>
          <Picker
            style={styles.picker}
            selectedValue={region}
            onValueChange={(itemValue) => setRegion(itemValue)}
          >
            <Picker.Item label="Sélectionnez une région" value="" />
            <Picker.Item label="Région 1" value="Région 1" />
            <Picker.Item label="Région 2" value="Région 2" />
            <Picker.Item label="Région 3" value="Région 3" />
          </Picker>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ville</Text>
          <Picker
            style={styles.picker}
            selectedValue={ville}
            onValueChange={(itemValue) => setVille(itemValue)}
          >
            <Picker.Item label="Sélectionnez une ville" value="" />
            <Picker.Item label="Ville 1" value="Ville 1" />
            <Picker.Item label="Ville 2" value="Ville 2" />
            <Picker.Item label="Ville 3" value="Ville 3" />
          </Picker>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Quartier</Text>
          <Picker
            style={styles.picker}
            selectedValue={quartier}
            onValueChange={(itemValue) => setQuartier(itemValue)}
          >
            <Picker.Item label="Sélectionnez un quartier" value="" />
            <Picker.Item label="Quartier 1" value="Quartier 1" />
            <Picker.Item label="Quartier 2" value="Quartier 2" />
            <Picker.Item label="Quartier 3" value="Quartier 3" />
          </Picker>
        </View>
      </TouchableOpacity>
    </View>
  );
}
  
const styles = StyleSheet.create({
  container: {
  flexDirection: 'row',
  alignItems: 'center',
  marginVertical: 10,
  marginLeft :10
},
inputContainer: {
  flex: 1,
  marginHorizontal: 5,
  flexDirection:'row',
},
label: {
  fontSize: 16,
  color: '#333',
  marginRight : 30
},
picker: {
  height: 40,
  backgroundColor: '#f2f2f2',
  borderRadius: 5,
  paddingHorizontal: 10,
  width: 180,
},
});

  export default Adresse;