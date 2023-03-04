import React from 'react';
import {View, TouchableOpacity} from'react-native';
import styles from './styles';
import Icon  from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign'
import FontAwesome from 'react-native-vector-icons/FontAwesome5'
import MaterialIcon from 'react-native-vector-icons/MaterialIcons' 
import { useNavigation } from '@react-navigation/native'
const Footers=({iconName1,iconName2,iconName3,type1,type2,type3,itemIdCours})=>{
    const navigation = useNavigation();
    console.warn(itemIdCours);
    return(
        <View style={styles.container}>
            <TouchableOpacity onPress={()=>{navigation.navigate('MesCoursScreen',{itemIdCours:itemIdCours})}}>
                <FontAwesome name={iconName1} type={type1} size={30} style={{marginLeft:100}}/>
            </TouchableOpacity>
            <TouchableOpacity>
                <Icon name={iconName2} type={type2} size={30} style={{marginLeft:40}}/>
            </TouchableOpacity>
            <TouchableOpacity>
                <MaterialIcon name={iconName3} type={type3} size={30} style={{marginLeft:40}}/>
            </TouchableOpacity>
        </View>
    )
};

export default Footers;