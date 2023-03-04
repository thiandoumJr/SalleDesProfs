import React, { Component } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import Styles from './styles';
import Footers from '../Footer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';


export default class MesCours extends Component {
  state = {
    search: '',
    dataSource: [
      { cours: 'Mathématiques', type: 'à la maison', heure: '17h-18h', dispo: 'Disponible',id:'1' },
      { cours: 'Physique', type: 'à la maison', heure: '16h-18h', dispo: 'Disponible' ,id:'2'},
      { cours: 'Anglais', type: 'en ligne', heure: '14h-16h', dispo: 'Indisponible',id:'3' },
      { cours: 'Français', type: 'à la maison', heure: '10h-12h', dispo: 'Indisponible' ,id:'4'},
      { cours: 'Histoire', type: 'en classe', heure: '8h-10h', dispo: 'Disponible',id:'5' },
      { cours: 'Chimie', type: 'en ligne', heure: '12h-14h', dispo: 'Disponible',id:'6' },
    ],
    filteredDataSource: [],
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
              <TouchableOpacity>
                <Text style={{ fontSize: 13, fontFamily: 'monospace', fontWeight: 'bold', color: 'black', marginRight: 10 }}>
                  Ajouter
                </Text>
              </TouchableOpacity>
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
                        <TouchableOpacity onPress={this.toggleModalTel}>
                            <Feather name="edit-2" size={15} color="black" style={{ }} />
                        </TouchableOpacity>
                    </View>

                     <Text style={Styles.itemTitle}>{item.cours}</Text>
                    <View style={Styles.itemDetailsContainer}>
                        <View style={Styles.itemDetail}>
                            <Text style={Styles.itemLabel}>Type:</Text>
                            <Text style={Styles.itemValue}>{item.type}</Text>
                         </View>
                         <View style={Styles.itemDetail}>
                              <Text style={Styles.itemLabel}>Heure:</Text>
                               <Text style={Styles.itemValue}>{item.heure}</Text>
                        </View>
                    </View>
                    <View style={Styles.itemDetailsContainer}>
                        <View style={Styles.itemDetail}>
                            <Text style={Styles.itemLabel}>Type:</Text>
                            <Text style={Styles.itemValue}>{item.type}</Text>
                         </View>
                         <View style={Styles.itemDetail}>
                              <Text style={Styles.itemLabel}>Heure:</Text>
                               <Text style={Styles.itemValue}>{item.heure}</Text>
                        </View>
                    </View>
                </View>
                )}
                keyExtractor={(item, index) => index.toString()}
            />


            </View>
          </View>
        </ScrollView>
        <Footers
          iconName1="chalkboard-teacher"
          iconName2="account"
          iconName3="settings-input-component"
          type1="AntDesign"
          type2="FontAwesome5"
          type3="MaterialIcons"
        />
      </SafeAreaView>
    );
  }   
}   