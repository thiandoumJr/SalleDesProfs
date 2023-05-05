import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Switch, TouchableOpacity, Modal, TextInput,Image } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import styles from './styles';
import Icon  from 'react-native-vector-icons/MaterialCommunityIcons';
//import DropdownList from '../DropdownList';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { SiGooglemaps } from "react-icons/ai";
import AddSchool from '../AddSchool';
import Entypo from 'react-native-vector-icons/Entypo';
import Footers from '../Footer';
import Ionicons from '@expo/vector-icons/Ionicons';
import ProfilePicture from './PhotoProfile';
import { getProfesseurById } from '../../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { updateProfesseur } from '../../api/api';
import Adresse from './adresse';
import {useAsyncStorage } from '@react-native-async-storage/async-storage';

export default class ProfilPage extends React.Component {
  
  constructor(props) {
    super(props);
    this.state = {
      ecoles:[],
      id: this.props.route.params.itemId, // Initialiser id avec la valeur de params.itemId
      accessToken: null, // Initialiser accessToken à null
      username: '',
      isModalVisibleNom: false,
      isModalVisibleTel: false,
      isModalVisibleBio : false,
      first_name: '',
      last_name: '',
      is_available: false,
      idPublic : '',
      quartier_name: '',
      parcours : '',
      successMessage: '',
      errorMessage: '',
      schools: [],
      adresse:'',
    };
    this.handleSubmitBio = this.handleSubmitBio.bind(this);
    this.updatefunction = this.updatefunction.bind(this);
  }
  async componentDidMount() {
    const { getItem } = useAsyncStorage('token');
    const id = this.props.route.params.itemId;
    console.log('id dans',id);
    const tokenObject = await getItem();
    const accessToken = JSON.parse(tokenObject).token;
    const profilData = await getProfesseurById(id, accessToken);
    console.log('profile data ',profilData);

    this.setState({ ...this.state, ...profilData });
}
async updatefunction() {
  const { getItem } = useAsyncStorage('token');
  const id = this.props.route.params.itemId;
  const tokenObject = await getItem();
  const accessToken = JSON.parse(tokenObject).token;
  const data = this.state;
  try {
    const updatedProfesseur = await updateProfesseur(id, accessToken, data);
    this.setState({ successMessage: 'Mise à jour réussie', errorMessage: '' });
    setTimeout(() => {
      this.setState({ successMessage: '' });
    }, 5000); // Afficher le message de succès pendant 5 secondes
  } catch (error) {
    console.error(error);
    this.setState({ successMessage: '', errorMessage: 'Erreur lors de la mise à jour' });
    setTimeout(() => {
      this.setState({ errorMessage: '' });
    }, 5000); // Afficher le message d'erreur pendant 5 secondes
  }
}
  toggleModalNom = () => {
    this.setState({ isModalVisibleNom: !this.state.isModalVisibleNom });
  };

  handleSubmitNom = () => {
    this.updatefunction();
    this.toggleModalNom();
  };
  toggleModalTel = () => {
    this.setState({ isModalVisibleTel: !this.state.isModalVisibleTel });
  };

  handleSubmitTel = () => {
    this.updatefunction();
    this.toggleModalTel();
  };

  handleDisponibilite = () => {
    this.updatefunction();
    this.setState({ is_available: !this.state.is_available });
  };
  toggleModalBio = () => {
    this.setState({ isModalVisibleBio: !this.state.isModalVisibleBio });
  };

  handleSubmitBio (){
    this.updatefunction();
    this.toggleModalBio();
  }
  
  
  render() {
    const { id, accessToken,ecoles,adresse } = this.state;
    return (
<SafeAreaView style={styles.container}>
  <ScrollView horizontal={false}>
   <View>
   {/* message en cas de Modification de quelques chose */}
      {this.state.successMessage ? (
        <Text style={styles.successMessage}>{this.state.successMessage}</Text>
      ) : null}
      {this.state.errorMessage ? (
        <Text style={styles.errorsMessage}>{this.state.errorMessage}</Text>
      ) : null}
      {/* Le reste de votre code */}
    </View>
   
    {/* pour changer la photo et identifiant oublique */}
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
    <View>
      <ProfilePicture />
    </View>
    <View style={{marginLeft: 'auto', marginRight: 20}}>
      <Text>Identifiant public</Text>
      <Text style={{fontSize:20, color: 'black', fontWeight: 'bold' }}>23 233</Text>
    </View>
    </View>


        {/* affichage du nom et du prenom */}
    <View style={styles.infos}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.nom}>
          {this.state.first_name} {this.state.last_name}
        </Text>
        <TouchableOpacity onPress={this.toggleModalNom}>
          <Feather name="edit-2" size={15} color="black" style={{ marginLeft: 10 }} />
        </TouchableOpacity>
      </View>
    </View>
    <View>
      <Text style={styles.matieres}>Prof Math, physiques, chimies</Text>
    </View>
    <View style={styles.infos}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Switch
          style={{ marginLeft: 0}}
          value={this.state.is_available}
          onValueChange={this.handleDisponibilite}
          trackColor={{ false: 'red', true: '#42EB33' }}
          thumbColor={this.checked ? 'white' : 'white'}
        />
        {this.state.is_available ? (
          <Text style={styles.disponible}>Disponible</Text>
        ) : (
          <Text style={styles.indisponible}>Indisponible</Text>
        )}
      </View>
    </View>
    

    <Modal visible={this.state.isModalVisibleNom} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Modifier le nom</Text>
          <TextInput
            style={styles.input}
            value={this.state.prenom}
            onChangeText={(text) => this.setState({ prenom: text })}
            placeholder="Prénom"
          />
          <TextInput
            style={styles.input}
            value={this.state.nom}
            onChangeText={(text) => this.setState({ nom: text })}
            placeholder="Nom"
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={this.toggleModalNom}>
              <Text style={styles.buttonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={this.handleSubmitNom}>
              <Text style={styles.buttonText}>Valider</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
    {/* <View >
        <Text style={{fontSize:15,fontWeight:'bold',fontFamily:'monospace',marginTop:10,color:'black'}}>Identifiant Publique</Text>
        <Text style={{fontSize:30,fontFamily:'monospace',fontWeight:'bold',color:'black'}}>{this.state.idPublic}</Text>
    </View> */}
    <View style={{flexDirection:'row',alignItems:'center', marginTop:20}}>
      <Icon name='phone' style={{marginRight:5,marginLeft:10,color:'black',fontSize:25}}/>
      <Text style={{color:'black',fontSize:15,fontWeight:'bold',fontFamily:'monospace'}}>
          Telephone
      </Text>
      <View >
      <Ionicons name="md-checkmark-circle" size={32} color="green" />
     </View>
      <TouchableOpacity onPress={this.toggleModalTel}>
          <Feather name="edit-2" size={15} color="black" style={{ marginLeft: 10 }} />
        </TouchableOpacity>
    </View>
    <View style={{width:'98%',marginLeft:10,height:30,backgroundColor:'white',alignContent:'center'}}>
      <Text style={{color:'black',fontSize:15,marginLeft:10,marginTop:5}}>{this.state.username}</Text>
    </View>
    <Modal visible={this.state.isModalVisibleTel} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Modifier le numéro</Text>
          <TextInput
            style={styles.input}
            value={this.state.username}
            onChangeText={(text) => this.setState({ username: text })}
            placeholder="Numéro"
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={this.toggleModalTel}>
              <Text style={styles.buttonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={this.handleSubmitTel}>
              <Text style={styles.buttonText}>Valider</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
    <View style={{flexDirection:'column',marginTop:15,marginLeft:15 ,alignItems:'center'}}>
      <FontAwesome5 name="home" style={{marginRight:10,marginLeft:10,color:'black',fontSize:20}}/>
      <Text style={{fontWeight:'bold',fontSize:15,color:'black',fontFamily:'monospace'}}>Adresse</Text>
      <Adresse />
    </View>
    
    <View>
      <View style={{flexDirection:'row',alignItems:'center',marginTop:30}}>
        <AntDesign name='enviroment' style={{fontSize:20 ,color:'black',marginLeft:10}}/>
        <Text style={{marginLeft:10,fontFamily:'monospace',fontSize:15,fontWeight:'bold',color:'black'}}>Localisation</Text>
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('Map')}>
        <Text style={{marginLeft:15,textDecorationLine:'underline'}}>Voir ma position sur la carte</Text>
      </TouchableOpacity>
      {/* <View>
        <SiGooglemaps />
      </View> */}
    </View>
    {/* Ici on pourra ajouter les etablissements frequenter par le prof */}
    <View style={{marginTop:20}}>
      <AddSchool id={id} accessToken={accessToken} ecoles={ecoles} />
    </View>
    {/* Modification Bio prof */}
      <View style={{width:'100%',height:30,flexDirection:'row',alignItems:'center',marginTop:20}}>
    {/* Button avec icon modify pour update le bio en passant l'identifiant du prof*/}
    <TouchableOpacity onPress={this.toggleModalBio} style={{position: 'absolute', right: 10}}>
        <Feather name="edit-2" size={15} color="black" />
    </TouchableOpacity>
    <Entypo name='briefcase' style={{color:'black' ,fontSize:25}}/>
    <Text style={{color:'black',fontSize:15,fontWeight:'bold',fontFamily:'monospace', marginLeft: 10}}>
      Parcours
    </Text>
    {/* Afficher le Bio du prof  */}
  </View>
  <View style={{ width: '100%', backgroundColor: 'white', paddingVertical: 5 ,marginBottom:20}}>
    {this.state.parcours ? <Text style={{ color: 'black', fontSize: 15, marginLeft: 10 }}>{this.state.parcours}</Text> : <Text  style={styles.emptyListText}>Données vides</Text>}
  </View>

  <Modal visible={this.state.isModalVisibleBio} animationType="slide" transparent={true}>
  <View style={styles.modalContainer}>
    <View style={styles.modalContentBio}>
      <Text style={styles.modalTitleBio}>Modifier la Bio</Text>
      
      <TextInput
        style={styles.inputBio}
        value={this.state.parcours}
        onChangeText={(text) => this.setState({ parcours: text })}
        placeholder="parcours"
        multiline={true}
        numberOfLines={4}
      />
    
      <View style={styles.buttonContainerBio}>
        <TouchableOpacity style={styles.buttonBio} onPress={this.toggleModalBio}>
          <Text style={styles.buttonTextBio}>Annuler</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonBio} onPress={this.handleSubmitBio}>
          <Text style={styles.buttonTextBio}>Valider</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</Modal>


  </ScrollView>
  <Footers
    iconName1="chalkboard-teacher" 
    iconName2="account" 
    iconName3="settings-input-component"
    type1="AntDesign"
    type2="FontAwesome5"
    type3="MaterialIcons"
    itemIdCours={1}
  />
</SafeAreaView>

    );
  }
}
