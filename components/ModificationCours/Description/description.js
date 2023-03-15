import React, { useState } from 'react';
import { Text, View, TouchableOpacity, Modal, TextInput, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

const Description = ({ description }) => {
  const [showMore, setShowMore] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [newDescription, setNewDescription] = useState(description);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  const getDescriptionDisplayText = () => {
    if (showMore) {
      return description;
    } else {
      const maxLength = 150;
      if (description.length > maxLength) {
        return description.substring(0, maxLength) + '...';
      } else {
        return description;
      }
    }
  };

  const handleSave = () => {
    // save the new description
    setModalVisible(false);
    setForceUpdate(!forceUpdate);  };

  const handleCancel = () => {
    // discard changes and close the modal
    setModalVisible(false);
    setNewDescription(description);
  };

  return (
    <View style={{ flexDirection: 'column', marginTop: 10 }}>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Feather name="edit-2" size={15} color="black" style={{ marginTop: 5 }} />
        </TouchableOpacity>
        <Text style={{ fontWeight: 'bold', fontSize: 17, marginLeft: 10 }}>Description</Text>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <Text style={{ flex: 1, textAlign: 'justify' }}>
          {getDescriptionDisplayText()}
          {description.length > 150 && (
            <Text style={{ color: 'blue', marginLeft: 10 }} onPress={toggleShowMore}>
              {showMore ? 'Voir moins' : 'Voir plus'}
            </Text>
          )}
        </Text>
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Modifier la description</Text>
            <TextInput
              value={newDescription}
              onChangeText={setNewDescription}
              style={styles.textInput}
              multiline={true}
              placeholder="Entrez une nouvelle description"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.buttonText}>Valider</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '90%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    width: '100%',
    height: 100,
    marginBottom: 20,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cancelButton: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  saveButton: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default Description;
