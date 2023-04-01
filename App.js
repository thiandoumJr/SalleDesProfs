import React from 'react';
import { View, Text, Image, ScrollView, TextInput, StyleSheet, ImageBackground,StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// importation de dfiiferentes pages 
import ProfilPage from './components/profil/profil';
import LoginScreen from './components/connexion';
import InscriptionScreen from './components/inscription';
import MesCours from './components/Mescours';
import ModificationCours from './components/ModificationCours';
const Stack = createNativeStackNavigator();



const App = () => {
  return (
        <NavigationContainer>
          <Stack.Navigator>
            {/* Page connexion */}
            <Stack.Screen name='LoginScreen' component={LoginScreen} options={{ headerShown: false }} />
            {/* page Mes Cours */}
            <Stack.Screen 
                  name='MesCoursScreen' component={MesCours} options={{ headerShown: false}}>
            </Stack.Screen>
            {/* page Modification des cours */}
            <Stack.Screen 
                  name='ModificationCours' component={ModificationCours} options={{ headerShown: false}}>
            </Stack.Screen>
            {/* Page profile prof */}
            <Stack.Screen 
                  name='ProfilScreen' component={ProfilPage} options={{ headerShown: false}}>
            </Stack.Screen>
            {/* Page inscription */}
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