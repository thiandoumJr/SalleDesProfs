import React, { Component } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, FlatList,Switch,Button  } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import Styles from './styles';
import Footer from '../Footer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Foundation from 'react-native-vector-icons/Foundation';
import {Picker} from '@react-native-picker/picker';
import Description from './Description/description';
import Cat_Mat from './Categorie/Cat_Mat';
import CollegeClassesScreen from './Niveaux';
import Lycee from './Niveaux/lycee';
import AvailabilityPicker from './Days';
import ExampleComponent from './PriseEnCharge';
import Plan from './Plan';


class ModificationCours extends React.Component {
  constructor(props) {
    super(props);
  }
  
  handleDisponibilite = () => {
    this.setState({ estDisponible: !this.state.estDisponible });
  };
  state = {
    search: '',
    alias: 'Maths',
    estDisponible: false,
    description : "Les mathématiques sont une discipline académique qui concerne l'étude de la quantité, de la structure, de l'espace et du changement. Elle comprend un ensemble de sous-domaines tels que l'arithmétique, l'algèbre, la géométrie, le calcul, la théorie des nombres, la logique, la statistique et la théorie des ensembles, entre autres.Les mathématiques sont utilisées pour résoudre des problèmes dans de nombreux domaines, notamment en science, en ingénierie, en finance, en économie et en informatique. Les mathématiques sont également importantes dans la vie quotidienne, par exemple pour gérer son budget, planifier des voyages ou calculer des probabilités.La discipline des mathématiques est basée sur la logique et la preuve. Les mathématiciens utilisent des symboles et des formules pour exprimer des concepts mathématiques et pour résoudre des problèmes. Les théories mathématiques sont construites à partir d'axiomes et de définitions de base, et les preuves sont utilisées pour déduire de nouveaux résultats à partir de ces bases. En résumé, les mathématiques sont une discipline clé pour la résolution de problèmes dans de nombreux domaines de la vie et sont fondées sur la logique et la preuve.",
    plan : "Les mathématiques sont une discipline académique qui concerne l'étude de la quantité, de la structure, de l'espace et du changement. Elle comprend un ensemble de sous-domaines tels que l'arithmétique, l'algèbre, la géométrie, le calcul, la théorie des nombres, la logique, la statistique et la théorie des ensembles, entre autres.Les mathématiques sont utilisées pour résoudre des problèmes dans de nombreux domaines, notamment en science, en ingénierie, en finance, en économie et en informatique. Les mathématiques sont également importantes dans la vie quotidienne, par exemple pour gérer son budget, planifier des voyages ou calculer des probabilités.La discipline des mathématiques est basée sur la logique et la preuve. Les mathématiciens utilisent des symboles et des formules pour exprimer des concepts mathématiques et pour résoudre des problèmes. Les théories mathématiques sont construites à partir d'axiomes et de définitions de base, et les preuves sont utilisées pour déduire de nouveaux résultats à partir de ces bases. En résumé, les mathématiques sont une discipline clé pour la résolution de problèmes dans de nombreux domaines de la vie et sont fondées sur la logique et la preuve.",

  };
  

  render() {
    const { data } = this.props.route.params;
  
    return (
      <SafeAreaView style={{ flex: 1,backgroundColor:'#D8F0FB' }}>
        {/* ici nous avons le header de la page , qui nous permettra de supprimer le cours si besoin */}
          <View>
            <View style={{ paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#fff', marginBottom: 10 }}>
              <Text style={{ fontSize: 25, color: 'black', fontFamily: 'monospace', fontWeight: 'bold', marginBottom: 10 }}>
                Mes Cours Particuliers
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View>
                  <Text style={{ fontSize: 14 }}>
                    cours a la maison{'>'}edition
                  </Text>
                </View>
                <TouchableOpacity style={{ alignItems: 'flex-end' }}>
                  <Text style={{ color: 'red', fontSize: 14 }}>
                    Supprimer le cours
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        <ScrollView horizontal={false}>
          <View style={Styles.container}>
            <Text style={{ textAlign: 'center' }}>Cours: {data.cours}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 10 ,alignItems:'flex-start',alignContent:'flex-start'}}>
              <Switch
                style={{ marginLeft: 0 }}
                value={this.state.estDisponible}
                onValueChange={this.handleDisponibilite}
                trackColor={{ false: 'red', true: '#42EB33' }}
                thumbColor={this.checked ? 'white' : 'white'}
              />
              {this.state.estDisponible ? (
                <Text style={Styles.disponible}>Offre visible</Text>
              ) : (
                <Text style={Styles.indisponible}>Offre invisible</Text>
              )}
            </View>
            {/* ici nous avons le code pour changer la categorie et ou la matiere */}
            <Cat_Mat />

            {/* ici nous avons le code concernant la modification de la description */}
            <Description description={this.state.description} />
            {/* ici nous affichons l'alias */}
            <View style={{flexDirection:"row",fontSize:17,marginTop:10}}>
              <Text>Alias: </Text>
              <Text>{this.state.alias}</Text>
            </View>
            {/* vue niveau college et lycee  */}
            <View style={{flexDirection:'row',alignItems:'center',marginTop:15}}>
                <FontAwesome size={18} name='graduation-cap'color={'black'}/>
                <Text style={{color:'black',fontSize:15}}>
                    Niveaux pris en charge
                </Text>
            </View>
            <CollegeClassesScreen />
            <Lycee />
            <AvailabilityPicker />
            {/* vue mensualite */}
            <View style={{ marginTop: 20 ,justifyContent:'center' }}>
              <View style={{flexDirection:'row',alignItems:'center',marginBottom:5}}>
                  <FontAwesome5 name='coins' size={25} color={'black'}/>
                  <Text style={{marginLeft:5,color:'black'}}>
                      Mensualite
                  </Text>
              </View>
              <TextInput
                defaultValue="50000"
                style={{
                  height: 40,
                  borderColor: 'black',
                  borderWidth: 1,
                  borderRadius: 5,
                  padding: 10,
                  width: 100,
                  textAlign: 'center',
                  backgroundColor: '#D8F0FB',
                }}
                keyboardType="numeric"
                onChangeText={text => console.log(text)}
              />
            </View>
            <ExampleComponent />
            <Plan plan={this.state.plan}/>
            {/* Enregistrer ou annuler  */}
            <View
              style={{
              flex: 1,
              marginTop: 10,
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignItems: 'center',
              paddingRight: 10,
              paddingLeft: 10, // Ajout de l'espace entre les deux boutons
              }} >

                <Button title="Enregistrer" color="#00cc00" />
                <View style={{ width: 10 }} /> {/* Espace entre les deux boutons */}
                <Button title="Annuler" color="#ff0000" />
             </View>                      
          </View>
          <View style={{marginBottom:10}}>
            <Text style={{color:'red'}}>Supprimer le cours</Text>
          </View>
        </ScrollView>
              <Footer
                iconName1="book" 
                iconName2="account"
                iconName3="login" 
                type1="solid" 
                type2="outline" 
                type3="outlined"
                  
              />
    </SafeAreaView>
    );
  }
}

export default ModificationCours;
