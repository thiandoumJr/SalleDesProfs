import React from 'react';
import { Modal, View, Text, TouchableOpacity, TextInput, StyleSheet, Switch } from 'react-native';
import { ajouterCours } from '../../../api/api';
import { useAsyncStorage } from '@react-native-async-storage/async-storage';
import ListeClasses from '../classe';
import { ajouteClasse } from '../../../api/api';
const CustomModal = ({ modalVisible, toggleModal }) => {
  const [nom, setNom] = React.useState('');
  const [mensualite, setMensualite] = React.useState('');
  const [visibilite, setVisibilite] = React.useState(true);
  const [champsToutLesEnfants, setChampsToutLesEnfants] = React.useState(false);
  const [plan, setPlan] = React.useState('');
  const [professor, setProfessor] = React.useState('');
  const [concernee, setConcernee] = React.useState('');
  const [classesSelected, setClassesSelected] = React.useState([]);
  const [ajouterClasse, setAjouterClasse] = React.useState(false);

  const handleAjouter = async () => {
    try {
      const { getItem } = useAsyncStorage('token');
      const tokenObject = await getItem();
      const accessToken = JSON.parse(tokenObject).token;
  
      if (ajouterClasse && classesSelected.length > 0) {
        const classeNoms = classesSelected.map(classe => classe); // Obtenir les noms des classes sélectionnées
        const classeIds = []; // Tableau pour stocker les IDs des classes ajoutées
  
        for (const nomClasse of classeNoms) {
          const classeCreee = await ajouteClasse(nomClasse, null, null, accessToken);
          console.log('classe cree',classeCreee);
         if(classeCreee){
           classeIds.push(classeCreee.id);
         }
        }
        console.log('classe ids',classeIds);
        await ajouterCours(nom,mensualite, visibilite, champsToutLesEnfants, plan, classeIds, accessToken);
      } else {
        await ajouterCours(nom,mensualite, visibilite, champsToutLesEnfants, plan, [], accessToken);
        
      }
    } catch (error) {
      console.error(error);
    }
  
    toggleModal();
  };
  
  
  
  
  
  const handleToggleVisibilite = () => {
    setVisibilite(!visibilite);
  };

  const handleToggleChampsToutLesEnfants = () => {
    setChampsToutLesEnfants(!champsToutLesEnfants);
  };

  const handleToggleAjouterClasse = () => {
    setAjouterClasse(!ajouterClasse);
  };

  const handleToggleClasseSelected = (classe) => {
    if (classesSelected.includes(classe)) {
      setClassesSelected(classesSelected.filter((c) => c !== classe));
    } else {
      setClassesSelected([...classesSelected, classe]);
    }
  };

  return (
    <Modal visible={modalVisible} animationType="slide">
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Contenu du modal</Text>
        <TextInput
          style={styles.input}
          placeholder="Titre du cours"
          value={nom}
          onChangeText={setNom}
        />
        <TextInput
          style={styles.input}
          placeholder="Mensualité"
          value={mensualite}
          onChangeText={setMensualite}
        />

        <TextInput
          style={styles.input}
          placeholder="Plan"
          value={plan}
          onChangeText={setPlan}
        />
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Visibilité:</Text>
          <Switch value={visibilite} onValueChange={handleToggleVisibilite} />
        </View>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Champs Tout Les Enfants:</Text>
          <Switch value={champsToutLesEnfants} onValueChange={handleToggleChampsToutLesEnfants} />
        </View>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Ajouter une classe:</Text>
          <Switch value={ajouterClasse} onValueChange={handleToggleAjouterClasse} />
        </View>
        {ajouterClasse && (
          <ListeClasses classesSelected={classesSelected} handleToggleClasseSelected={handleToggleClasseSelected} />
        )}

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
            <Text style={styles.buttonText}>Fermer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={handleAjouter}>
            <Text style={styles.buttonText}>Ajouter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 40,
    width: '80%',
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    color: 'black',
    placeholderTextColor: 'gray',
  },
  switchContainer: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  switchLabel: {
    marginRight: 10,
  },
 
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 10,
  },
  button: {
    marginBottom: 10,
    marginTop: 10,
    backgroundColor: 'lightblue',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: 'green',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginLeft :20,
  },
  closeButton: {
    backgroundColor: 'red',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginRight :20
  },
});

export default CustomModal;
