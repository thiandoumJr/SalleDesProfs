import React , {useEffect }from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import InscriptionScreen from '../inscription';
import { user_login } from '../../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';


export default function LoginScreen({ navigation,route }) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState(null); // <-- new state variable
  const [successMessage, setSuccessMessage] = React.useState(null); // <-- new state variable

  useEffect(() => {
    if (route.params?.successMessage) {
      setSuccessMessage(route.params.successMessage);
    }
  }, [route.params]);
  // async function handleLogin() {
  //   try {
  //     const response = await user_login(username, password);
  //     if (response.access) {
  //       if (Platform.OS === 'web') {
  //         console.log(response.id);
  //         navigation.navigate('ProfilScreen', {itemId:response.id});
  //       } else {
  //         await AsyncStorage.setItem('AccessToken', response.access);
  //         console.log(response.id);
  //         navigation.navigate('ProfilScreen', {itemId:response.id});
  //       }
  //     } else {
  //       setErrorMessage('Mot de passe ou nom d\'utilisateur incorrect'); // <-- set error message
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setErrorMessage('Une erreur est survenue. Veuillez réessayer.'); // <-- set error message
  //   }
  // }
  async function handleLogin() {
    try {
      const response = await user_login(username, password);
      if (response.token) { // <-- Vérifie si un token est retourné
        navigation.navigate('ProfilScreen', {itemId: response.id}); // <-- Passer response.userId au lieu de response.id
      } else {
        setErrorMessage('Erreur d\'authentification'); // <-- Affiche un message d'erreur si aucun token n'est retourné
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Une erreur est survenue. Veuillez réessayer.');
    }
  }
  


  return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Connexion</Text>
          <View style={styles.form}>
          {successMessage && ( // Affichage du message de succès d'inscription
            <Text style={styles.success}>{successMessage}</Text>
          )}

          {errorMessage && ( // Affichage du message d'erreur
            <Text style={styles.error}>{errorMessage}</Text>
          )}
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
              <Text style={styles.signupText}>Creer un compte</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
  );
}
