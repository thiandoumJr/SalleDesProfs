import React,{useEffect} from 'react';
import {View, Text, Image,TextInput,SafeAreaView,ScrollView,TouchableOpacity} from 'react-native'; 
import Styles from './styles'; 
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Foundation from 'react-native-vector-icons/Foundation';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useLinkProps } from '@react-navigation/native';



const HeaderCours=(onChangeTexte)=>{

    useEffect(()=>{
        
    });
   return(

        <View>
            <View style={Styles.header}>
                <Text style={{fontSize:25,color:'black',fontFamily:'monospace',fontWeight:'bold',marginLeft:20}}>
                    Mes Cours Particuliers
                </Text>
                <View style={Styles.searchBar}>
                    <View style={Styles.searchView}>
                        <AntDesign name='search1' style={{fontSize:20,marginLeft:10}}/>
                        <TextInput 
                            placeholder='Recherche'
                            onChangeText={onChangeTexte}
                            style={{flex:1,fontSize:15,marginLeft:10,marginBottom:-3}}
                        />
                    </View>
                    <TouchableOpacity>
                        <Ionicons name='filter' size={40} style={{color:'black'}}/>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={Styles.categorie}>
                <TouchableOpacity>
                    <Text style={{fontSize:15,fontFamily:'monospace',fontWeight:'bold',marginLeft:10,color:'black'}}>
                        A la Maison
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={{fontSize:15,fontFamily:'monospace',fontWeight:'bold'}}>
                        En Classe
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={{fontSize:15,fontFamily:'monospace',fontWeight:'bold',marginRight:10}}>
                        En Ligne
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
   )
}

export default HeaderCours;