import React from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import InscriptionScreen from '../inscription';
import { user_login } from '../../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';


export default function LoginScreen({ navigation }) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);

  async function handleLogin() {
    try {
      const response = await user_login(username, password);
      if (response.access) {
        if (Platform.OS === 'web') {
          console.log(response.id);
          navigation.navigate('ProfilScreen', {itemId:response.id});
        } else {
          await AsyncStorage.setItem('AccessToken', response.access);
          console.log(response.id);
          navigation.navigate('ProfilScreen', {itemId:response.id});
        }
      } else {
        console.log('Mot de passe ou nom d\'utilisateur incorrect');
      }
    } catch (error) {
      console.error(error);
    }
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
              <Text style={styles.signupText}>Mot de passe oublié ?</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
  );
}
