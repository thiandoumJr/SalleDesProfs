import React from 'react';
import { View, Text, Image, ScrollView, TextInput, StyleSheet, ImageBackground,StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// importation de dfiiferentes pages 
import ProfilPage from './components/profil/profil';
import LoginScreen from './components/connexion';
import InscriptionScreen from './components/inscription';
const Stack = createNativeStackNavigator();



const App = () => {
  return (
        <NavigationContainer>
          <Stack.Navigator>
          <Stack.Screen name='LoginScreen' component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen 
                  name='ProfilScreen' component={ProfilPage} options={{ headerShown: false}}>
            </Stack.Screen>
            <Stack.Screen name='InscriptionScreen' component={InscriptionScreen} options={{ headerShown: false}}/>
          </Stack.Navigator>
        </NavigationContainer>
                
  

  );
}

const styles=StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: 'blue',
  },

  title:{
    fontSize:30,
    fontFamily:'black'
  }
});

export default App;