// import React from 'react';
// import { View, Text, TouchableOpacity, TextInput, StyleSheet ,Modal,Switch,SafeAreaView,ScrollView} from 'react-native';
// import Feather from 'react-native-vector-icons/Feather';
// import { styles } from './styles';

// export default class ProfilPage extends React.Component {
//   constructor(props){
//     super(props);
//     this.state={
//       username:'',
//       isModalVisibleNom: false,
//       prenom: '',
//       nom: '',
//     };
//   }

//   toggleModalNom = () => {
//     this.setState({ isModalVisibleNom: !this.state.isModalVisibleNom });
//   }

//   handleSubmitNom = () => {
//     this.toggleModalNom();
//   }

//   render() {
//     return (
//     <SafeAreaView style={styles.container}>
//         <ScrollView horizontal={false}>
//             <View style={styles.infos} >
//                 <View style={{flexDirection:"row"}}>
//                     <View>
//                     <Text style={{fontWeight:'bold',fontSize:15,color:'black'}}>
//                     {/* {this.state.prenom} {this.state.nom} */}
//                     Mouhamed Bensouda
//                     </Text>
//                     <TouchableOpacity onPress={this.toggleModalNom}>
//                     <Feather name="edit-2" size={15} color="black" style={{marginLeft:10}}/>
//                     </TouchableOpacity>
//                     <Modal visible={this.state.isModalVisibleNom} animationType="slide" transparent={true}>
//                     <View style={styles.modalContainer}>
//                         <View style={styles.modalContent}>
//                         <Text style={styles.modalTitle}>Modifier le nom</Text>
//                         <TextInput style={styles.input} value={this.state.prenom} onChangeText={(text) => this.setState({ prenom: text })} placeholder="Prénom"/>
//                         <TextInput style={styles.input} value={this.state.nom} onChangeText={(text) => this.setState({ nom: text })} placeholder="Nom"/>
//                         <View style={styles.buttonContainer}>
//                             <TouchableOpacity style={styles.button} onPress={this.handleSubmitNom}>
//                             <Text style={styles.buttonText}>Valider</Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity style={styles.button} onPress={this.toggleModalNom}>
//                             <Text style={styles.buttonText}>Annuler</Text>
//                             </TouchableOpacity>
//                         </View>
//                         </View>
//                     </View>
//                     </Modal>
//                 </View>
//                 <View>
//                     <Text style={{fontWeight:'bold',fontSize:15,color:'black'}}>
//                         Prof Math,physiques,chimies
//                     </Text>
//                     <View style={{flexDirection:'row',alignItems:'center',alignContent:'flex-start'}}>
//                         <Switch style={{marginLeft:-10}}
//                             value={this.state.estDisponible}
//                             //onValueChange={()=>this.updateDisponibilite()}
//                             trackColor={{false : 'red',true:'#42EB33'}}
//                             thumbColor={this.checked ? 'white' : 'white'}
//                         />
//                         {
//                             this.state.estDisponible==false?
//                         <View>
//                             <Text style={{color:'black',fontWeight:'bold',fontSize:15}}>Indisponible</Text>
//                         </View>
//                         :
//                         <View>
//                             <Text style={{color:'black',fontWeight:'bold',fontSize:15}}>Disponible</Text>
//                         </View>
//                         }
//                         </View>
//                     </View>
//                 </View>
//             </View>
//         </ScrollView>
//     </SafeAreaView>
//     );
//   }
// }


import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Switch, TouchableOpacity, Modal, TextInput,Image } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import styles from './styles';

export default class ProfilPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      isModalVisibleNom: false,
      prenom: 'Mouhamed',
      nom: 'Bensouda',
      estDisponible: false,
    };
  }

  toggleModalNom = () => {
    this.setState({ isModalVisibleNom: !this.state.isModalVisibleNom });
  };

  handleSubmitNom = () => {
    this.toggleModalNom();
  };

  handleDisponibilite = () => {
    this.setState({ estDisponible: !this.state.estDisponible });
  };

  render() {
    return (
        
//       <SafeAreaView style={styles.container}>
//         <ScrollView horizontal={false}>
//         <View style={styles.IdentifiantDiv}>
//                             <Text style={{fontSize:15,fontWeight:'bold',fontFamily:'monospace',marginTop:10,color:'black'}}>Identifiant Publique</Text>
//                             <Text style={{fontSize:30,fontFamily:'monospace',fontWeight:'bold',color:'black'}}>255444</Text>
//     </View>
//         <View style={styles.infos}>
//   <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//     <Text style={styles.nom}>
//       {this.state.prenom} {this.state.nom}
//     </Text>
//     <TouchableOpacity onPress={this.toggleModalNom}>
//         <Feather name="edit-2" size={15} color="black" style={{ marginLeft: 10 }} />
//     </TouchableOpacity>
//     <Switch
//       style={{ marginLeft: -10 }}
//       value={this.state.estDisponible}
//       onValueChange={this.handleDisponibilite}
//       trackColor={{ false: 'red', true: '#42EB33' }}
//       thumbColor={this.checked ? 'white' : 'white'}
//     />
//     {this.state.estDisponible ? (
//       <Text style={styles.disponible}>Disponible</Text>
//     ) : (
//       <Text style={styles.indisponible}>Indisponible</Text>
//     )}
//   </View>
// </View>

//         <Modal visible={this.state.isModalVisibleNom} animationType="slide" transparent={true}>
//           <View style={styles.modalContainer}>
//             <View style={styles.modalContent}>
//               <Text style={styles.modalTitle}>Modifier le nom</Text>
//               <TextInput
//                 style={styles.input}
//                 value={this.state.prenom}
//                 onChangeText={(text) => this.setState({ prenom: text })}
//                 placeholder="Prénom"
//               />
//               <TextInput
//                 style={styles.input}
//                 value={this.state.nom}
//                 onChangeText={(text) => this.setState({ nom: text })}
//                 placeholder="Nom"
//               />
//               <View style={styles.buttonContainer}>
//                 <TouchableOpacity style={styles.button} onPress={this.handleSubmitNom}>
//                   <Text style={styles.buttonText}>Valider</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.button} onPress={this.toggleModalNom}>
//                   <Text style={styles.buttonText}>Annuler</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         </Modal>
//         <View>
//               <Text style={styles.matieres}>Prof Math, physiques, chimies</Text>
//          </View>
                        
//         </ScrollView>
//       </SafeAreaView>
<SafeAreaView style={styles.container}>
  <ScrollView horizontal={false}>
    <View style={styles.profile}>
      <Image source={{ uri: 'https://via.placeholder.com/150' }} style={styles.profilePicture} />
    </View>
    <View style={styles.infos}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.nom}>
          {this.state.prenom} {this.state.nom}
        </Text>
        <TouchableOpacity onPress={this.toggleModalNom}>
          <Feather name="edit-2" size={15} color="black" style={{ marginLeft: 10 }} />
        </TouchableOpacity>
      </View>
    </View>
    <View style={styles.infos}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Switch
          style={{ marginLeft: -10 }}
          value={this.state.estDisponible}
          onValueChange={this.handleDisponibilite}
          trackColor={{ false: 'red', true: '#42EB33' }}
          thumbColor={this.checked ? 'white' : 'white'}
        />
        {this.state.estDisponible ? (
          <Text style={styles.disponible}>Disponible</Text>
        ) : (
          <Text style={styles.indisponible}>Indisponible</Text>
        )}
      </View>
    </View>
    <View>
      <Text style={styles.matieres}>Prof Math, physiques, chimies</Text>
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
            <TouchableOpacity style={styles.button} onPress={this.handleSubmitNom}>
              <Text style={styles.buttonText}>Valider</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={this.toggleModalNom}>
              <Text style={styles.buttonText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  </ScrollView>
</SafeAreaView>

    );
  }
}
