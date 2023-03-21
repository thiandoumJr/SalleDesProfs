// import React from 'react';
// import {View, TouchableOpacity} from'react-native';
// import styles from './styles';
// import Icon  from 'react-native-vector-icons/MaterialCommunityIcons';
// import AntDesign from 'react-native-vector-icons/AntDesign'
// import FontAwesome from 'react-native-vector-icons/FontAwesome5'
// import MaterialIcon from 'react-native-vector-icons/MaterialIcons' 
// import { useNavigation } from '@react-navigation/native'
// const Footers=({iconName1,iconName2,iconName3,type1,type2,type3,itemIdCours})=>{
//     const navigation = useNavigation();
//     console.warn(itemIdCours);
//     return(
//         <View style={styles.container}>
//             <TouchableOpacity onPress={()=>{navigation.navigate('MesCours',{itemIdCours:itemIdCours})}}>
//                 <FontAwesome name={iconName1} type={type1} size={30} style={{marginLeft:100}}/>
//             </TouchableOpacity>
//             <TouchableOpacity>
//                 <Icon name={iconName2} type={type2} size={30} style={{marginLeft:40}}/>
//             </TouchableOpacity>
//             <TouchableOpacity>
//                 <MaterialIcon name={iconName3} type={type3} size={30} style={{marginLeft:40}}/>
//             </TouchableOpacity>
//         </View>
//     )
// };

// export default Footers;
// importations nécessaires
import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

// composant Footer
const Footer = ({ iconName1, iconName2, iconName3, type1, type2, type3, itemIdCours }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate('MesCoursScreen', { itemIdCours: itemIdCours })}>
        <FontAwesome name={iconName1} type={type1} size={30} style={{ }} />
        <Text style={{ textAlign: 'center' }}>MesCours</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('ProfilScreen')}>
        <Icon name={iconName2} type={type2} size={30} style={{ }} />
        <Text style={{ textAlign: 'center' }}>Profil</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('InscriptionScreen')}>
        <MaterialIcon name={iconName3} type={type3} size={30} style={{ }} />
        <Text style={{ textAlign: 'center' }}>Connexion</Text>
      </TouchableOpacity>
    </View>
  );
};

// styles
const styles = {
  container: {
    flexDirection: 'row',
    justifyContent :'space-between',
    alignItems: 'center',
    textAlign : 'center',
    backgroundColor: '#F5FCFF',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#ECEFF1',
  },
};

// exportation du composant
export default Footer;
