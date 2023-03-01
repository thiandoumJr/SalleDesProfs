// import React, { useState } from 'react';
// import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
// import { Input, Button } from 'react-native-elements';
// import Icon from 'react-native-vector-icons/Ionicons';
// import styles from './styles';

// export default function LoginScreen({ navigation }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const handleLogin = () => {
//     // handle login logic here
//   }

//   const toggleShowPassword = () => {
//     setShowPassword(!showPassword);
//   }

//   return (
 
//       <SafeAreaView style={styles.container}>
//         <ScrollView contentContainerStyle={styles.scrollContainer}>
//           <Text style={styles.title}>Connexion</Text>
//           <View style={styles.form}>
//             <Input
//               placeholder="Numéro de téléphone"
//               leftIcon={<Icon name="phone-outline" size={24} color="grey" />}
//               value={username}
//               onChangeText={(text) => setUsername(text)}
//               keyboardType="phone-pad"
//               containerStyle={styles.inputContainer}
//               inputStyle={styles.input}
//             />
//             <Input
//               placeholder="Mot de passe"
//               leftIcon={<Icon name="lock-outline" size={24} color="grey" />}
//               value={password}
//               onChangeText={(text) => setPassword(text)}
//               secureTextEntry={!showPassword}
//               containerStyle={styles.inputContainer}
//               inputStyle={styles.input}
//               rightIcon={
//                 <TouchableOpacity onPress={toggleShowPassword}>
//                   <Icon name={showPassword ? "eye-outline" : "eye-off-outline"} size={24} color="grey" />
//                 </TouchableOpacity>
//               }
//             />
//             <Button
//               title="Se connecter"
//               onPress={handleLogin}
//               containerStyle={styles.buttonContainer}
//               buttonStyle={styles.button}
//               titleStyle={styles.buttonTitle}
//             />
//             <TouchableOpacity onPress={() => {navigation.navigate('InscriptionScreen')}}>
//               <Text style={styles.signupText}>S'inscrire si vous n'avez pas de compte</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//   );
// }
import React from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import InscriptionScreen from '../inscription';


export default function LoginScreen({ navigation }) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);

  const handleLogin = () => {
    // handle login logic here
  }

  return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Connexion</Text>
          <View style={styles.form}>
            <Input
              placeholder="Numéro de téléphone"
              leftIcon={<Icon name="call-outline" size={24} color="grey" />}
              value={username}
              onChangeText={(text) => setUsername(text)}
              keyboardType="phone-pad"
              containerStyle={styles.inputContainer}
              inputStyle={styles.input}
            />
            <Input
              placeholder="Mot de passe"
              leftIcon={<Icon name="lock-closed-outline" size={24} color="grey" />}
              rightIcon={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Icon name={showPassword ? "eye-off-outline" : "eye-outline"} size={24} color="grey" />
                </TouchableOpacity>
              }
              value={password}
              onChangeText={(text) => setPassword(text)}
              secureTextEntry={!showPassword}
              containerStyle={styles.inputContainer}
              inputStyle={styles.input}
            />
            <Button
              title="Se connecter"
              onPress={handleLogin}
              containerStyle={styles.buttonContainer}
              buttonStyle={styles.button}
              titleStyle={styles.buttonTitle}
            />
            <TouchableOpacity onPress={() => {navigation.navigate('InscriptionScreen')}}>
              <Text style={styles.signupText}>S'inscrire si vous n'avez pas de compte</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
  );
}
