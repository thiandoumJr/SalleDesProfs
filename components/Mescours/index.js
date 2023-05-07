import React, { Component } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import Styles from './styles';
import Footer from '../Footer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Foundation from 'react-native-vector-icons/Foundation';
import CustomModal from './AjoutCours';

export default class MesCours extends Component {
  state = {
    search: '',
    dataSource: [
      { cours: 'Mathématiques', type: 'à la maison', heure: '17h-18h', dispo: 'Disponible',id:'1',salaireMensuel :'70000',priseEnChargeEnfants :'oui',classe : 'terminal'},
      { cours: 'Physique', type: 'à la maison', heure: '16h-18h', dispo: 'Disponible' ,id:'2',salaireMensuel :'50000',priseEnChargeEnfants :'oui',classe : 'terminal'},
      { cours: 'Anglais', type: 'en ligne', heure: '14h-16h', dispo: 'Indisponible',id:'3',salaireMensuel :'30000' ,priseEnChargeEnfants :'non',classe : 'terminal'},
      { cours: 'Français', type: 'à la maison', heure: '10h-12h', dispo: 'Indisponible' ,id:'4',salaireMensuel :'40000',priseEnChargeEnfants :'non',classe : 'terminal'},
      { cours: 'Histoire', type: 'en classe', heure: '8h-10h', dispo: 'Disponible',id:'5',salaireMensuel :'80000' ,priseEnChargeEnfants :'oui',classe : 'terminal'},
      { cours: 'Chimie', type: 'en ligne', heure: '12h-14h', dispo: 'Disponible',id:'6' ,salaireMensuel :'60000' ,priseEnChargeEnfants :'non',classe : 'terminal'},
    ],
    filteredDataSource: [],
    modalVisible: false,
  };
  

  componentDidMount() {
    this.setState({
      filteredDataSource: this.state.dataSource,
    });
  }

  searchFilterFunction = (text) => {
    const newData = this.state.dataSource.filter((item) => {
      const itemData = `${item.cours.toUpperCase()} ${item.type.toUpperCase()}`;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });

    this.setState({
      filteredDataSource: newData,
      search: text,
    });
  };
  toggleModal = () => {
    this.setState((prevState) => ({
      modalVisible: !prevState.modalVisible,
    }));
  };

  renderItem = ({ item }) => (
    <TouchableOpacity>
      <View style={Styles.item}>
        <View style={Styles.itemHeader}>
          <Text style={{ fontSize: 18, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginLeft: 10 }}>
            {item.cours}
          </Text>
          <Text style={{ fontSize: 12, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginLeft: -30 }}>
            {item.dispo} Disponible
          </Text>
          <TouchableOpacity>
            <Text style={{ fontSize: 13, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginRight: 10 }}>
              Ajouter
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={{ fontSize: 14, fontFamily: 'monospace', color: 'black', marginLeft: 10 }}>
          {item.type}
        </Text>
        <Text style={{ fontSize: 14, fontFamily: 'monospace', color: 'black', marginLeft: 10 }}>
          {item.heure}
        </Text>
      </View>
    </TouchableOpacity>
  );

  render() {
    return (
        <SafeAreaView style={{ flex: 1 }}>
        <View>
          <View style={Styles.header}>
            <Text style={{ fontSize: 25, color: 'black', fontFamily: 'monospace', fontWeight: 'bold', marginLeft: 20 }}>
              Mes Cours Particuliers
            </Text>
            <View style={Styles.searchBar}>
              <View style={Styles.searchView}>
                <AntDesign name='search1' style={{ fontSize: 20, marginLeft: 10 }} />
                <TextInput
                  placeholder='Recherche'
                  onChangeText={(text) => this.searchFilterFunction(text)}
                  style={{ flex: 1, fontSize: 15, marginLeft: 10, marginBottom: -3 }}
                />
              </View>
              <TouchableOpacity>
                <Ionicons name='filter' size={40} style={{ color: 'black' }} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={Styles.categorie}>
            <TouchableOpacity>
              <Text style={{ fontSize: 15, fontFamily: 'monospace', fontWeight: 'bold', marginLeft: 10, color: 'black' }}>
                A la Maison
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={{ fontSize: 15, fontFamily: 'monospace', fontWeight: 'bold' }}>
                En Classe
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={{ fontSize: 15, fontFamily: 'monospace', fontWeight: 'bold', marginRight: 10 }}>
                En Ligne
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView horizontal={false}>
          <View style={Styles.body}>
            <View style={Styles.headList}>
              <Text style={{ fontSize: 20, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginLeft: 10 }}>
                Cours a la maison:
              </Text>
              <Text style={{ fontSize: 12, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginLeft: -30 }}>
                1 Disponible
              </Text>
              <TouchableOpacity onPress={this.toggleModal}>
                <Text style={{ fontSize: 13, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginRight: 10 }}>
                  Ajouter
                </Text>
              </TouchableOpacity>
              <CustomModal modalVisible={this.state.modalVisible} toggleModal={this.toggleModal} />
            </View>
            {/* a faire dans le flat list */}
            {/* <FlatListCours/> */}
            <View>
            <FlatList
                data={this.state.filteredDataSource}
                renderItem={({ item }) => (
                <View style={Styles.itemContainer}>
                   <View style={Styles.itemOffre}>
                        {item.dispo === 'Disponible' ? (
                            <FontAwesome name="circle" size={16} color="green" style={Styles.itemOffreIcon} />
                        ) : (
                            <FontAwesome name="circle" size={16} color="red" style={Styles.itemOffreIcon} />
                        )}
                        <Text style={Styles.itemOffreLabel}>{item.dispo}</Text>
                        <Text style={Styles.itemValue}>#{item.id}</Text>
                        <TouchableOpacity onPress={() => this.props.navigation.navigate('ModificationCours', {data: item})}>
                          <Feather name="edit-2" size={15} color="black" style={{ }} />
                        </TouchableOpacity>

                    </View>

                    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',flex:1,width:'100%'}}>

                        {/* View Niveau */}
                        <View style={{flexDirection:'column',alignContent:'center',marginLeft:5,marginTop:25}}>
                            <View style={{flexDirection:'row',alignItems:'center'}}>
                                <FontAwesome size={18} name='graduation-cap'color={'black'}/>
                                <Text style={{color:'black',fontSize:15}}>
                                    Niveaux
                                </Text>
                            </View>
                            <View style={{width:170,backgroundColor:'#D8F0FB',borderRadius:5,borderWidth:1,marginTop:10}}>
                                <FlatList
                                    data={[
                                        {type: 'Terminal'},
                                        {type: 'Première'},
                                        {type: 'Seconde'}
                                    ]}
                                    renderItem={({ item }) => (
                                        <View style={{flexDirection: 'row', alignItems: 'center', marginLeft: 10}}>
                                        <View style={{width: 10, height: 10, borderRadius: 5, backgroundColor: '#000', marginRight: 10}} />
                                        <Text>{item.type}</Text>
                                        </View>
                                    )}
                                    keyExtractor={(item,index) => index.toString()}
                                />

                            </View>
                        </View>
                        {/* View Horaire */}
                        <View style={{flexDirection:'column',alignContent:'center'}}>
                            <View style={{flexDirection:'row',alignItems:'center'}}>
                                <Foundation name='calendar' size={25} style={{color:'black',}} />
                                <Text style={{color:'black',fontSize:20,marginLeft:5}}>Horaire</Text>
                            </View>
                            <View style={{backgroundColor:'#D8F0FB',borderWidth:1,borderRadius:10,marginLeft:10}}>
                                <View style={{flexDirection: 'row', alignItems: 'center', alignContent:'center',justifyContent:'center',marginLeft:10}}>
                                    <View style={{width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#000',marginRight:10}} />
                                    <Text style={{marginRight:10}}>{item.heure}</Text>
                                </View>
                            </View>
                         </View>


                    </View>
                     {/* View prise en charge et mensualite */}
                        <View style={{marginTop:20 ,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
                            {/* View prise en charge */}
                            <View style={{flexDirection:'column',marginLeft:10}}>
                                <Icon name='human-male-child' size={25} color={'black'}/>
                                <View style={{flexDirection:'row',alignItems:'center'}}>
                                    <View style={{flexDirection:'column',alignItems:'flex-start'}}>
                                        <Text style={{color:'black',}}>
                                            Prise en charge
                                        </Text>
                                        <Text style={{color:'black',}}>
                                            de tous les enfants
                                        </Text>
                                    </View>
                                    
                                    <View style={Styles.viewPriseEnChargeEnfant}>
                                        <Text style={{color:'black'}}>
                                            {item.priseEnChargeEnfants}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            {/* View mensualite */}
                            <View style={{flexDirection:'column',alignItems:'flex-end',marginRight:0}}>
                                <View style={{flexDirection:'row',alignItems:'center',marginBottom:5}}>
                                    <FontAwesome5 name='coins' size={25} color={'black'}/>
                                    <Text style={{marginLeft:5,color:'black'}}>
                                        Mensualite
                                    </Text>
                                </View>
                                <View style={Styles.viewSalaireMensuel}>
                                    <Text style={{color:'black'}}>
                                        {item.salaireMensuel} Fcfa
                                    </Text>
                                </View>
                            </View>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end',marginTop:15,marginBottom:-10 }}>
                      <TouchableOpacity
                        onPress={() => console.log('Voir le plan du cours')}
                      >
                        <Text style={{ color: 'blue',textDecorationLine: 'underline' }}>Voir le plan du cours</Text>
                      </TouchableOpacity>
                    </View>
                    
                    
                </View>
                )}
                keyExtractor={(item, index) => index.toString()}
            />


            </View>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <TouchableOpacity
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  borderWidth: 2,
                  borderColor: 'black',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor:'white',
                  marginTop:20,
                  marginBottom:20
                }}
                onPress={this.toggleModal}
              >
                <FontAwesome name="plus" size={20} color="black" style={{ lineHeight: 50 }} />
              </TouchableOpacity>
            </View>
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