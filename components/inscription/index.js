import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import { register } from '../../api/auth';

export default function InscriptionScreen({ navigation }) {
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleInscription = async () => {
    try {
      const response = await register(prenom, nom, telephone, password);
      console.log('Inscription réussie : ', response);
    } catch (error) {
      console.error('Erreur d\'inscription : ', error);
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  }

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
              value={telephone}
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
