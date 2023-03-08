import React from 'react';
import { View, Text } from 'react-native';

class ModificationCours extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { data } = this.props.route.params;
  
    return (
      <View>
        <Text>Données de l'élément sélectionné:</Text>
        <Text>Cours: {data.cours}</Text>
        <Text>Type: {data.type}</Text>
        <Text>Heure: {data.heure}</Text>
        <Text>Dispo: {data.dispo}</Text>
        <Text>...</Text>
      </View>
    );
  }
}

export default ModificationCours;
