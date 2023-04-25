import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import { registerProfesseur } from '../../api/api';

export default function InscriptionScreen({ navigation }) {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [username, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const handleInscription = async () => {
    // if (password !== confirmPassword) {
    //   setPasswordError('Les mots de passe ne correspondent pas.');
    //   return;
    // }
    try {
      await registerProfesseur(prenom, nom, username, password);
      console.log('Inscription réussie');
      navigation.navigate('LoginScreen', { successMessage: 'Inscription réussie !' });

    } catch (error) {
      console.error('Erreur d\'inscription : ', error);
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const validatePassword = () => {
    if (password !== confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas.');
    } else {
      setPasswordError('');
    }
  };

  return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Inscription</Text>
          <View style={styles.form}>
            <Input
              placeholder="Prénom"
              leftIcon={<Icon name="person-outline" size={24} color="grey" />}
              value={prenom}
              onChangeText={(text) => setPrenom(text)}
              containerStyle={styles.inputContainer}
              inputStyle={styles.input}
            />
            <Input
              placeholder="Nom"
              leftIcon={<Icon name="person-outline" size={24} color="grey" />}
              value={nom}
              onChangeText={(text) => setNom(text)}
              containerStyle={styles.inputContainer}
              inputStyle={styles.input}
            />
            <Input
              placeholder="Numéro de téléphone"
              leftIcon={{ type: 'font-awesome', name: 'phone' }}j 
              value={username}
              onChangeText={(text) => setTelephone(text)}
              keyboardType="phone-pad"
              containerStyle={styles.inputContainer}
              inputStyle={styles.input}
            />
            <Input
              placeholder="Mot de passe"
              leftIcon={<Icon name="lock-closed-outline" size={24} color="grey" />}
              value={password}
              onChangeText={(text) => setPassword(text)}
              secureTextEntry={!showPassword}
              containerStyle={styles.inputContainer}
              inputStyle={styles.input}
              rightIcon={
                <TouchableOpacity onPress={toggleShowPassword}>
                  <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="grey" />
                </TouchableOpacity>
              }
            />
            <Button
              title="S'inscrire"
              onPress={handleInscription}
              containerStyle={styles.buttonContainer}
              buttonStyle={styles.button}
              titleStyle={styles.buttonTitle}
            />
            
            <TouchableOpacity onPress={() => {navigation.navigate('LoginScreen')}}>
              <Text style={styles.signupText}>Vous avez déjà un compte ? Se connecter</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
  );
}
