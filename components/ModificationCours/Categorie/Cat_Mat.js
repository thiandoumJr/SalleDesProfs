import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default class Cat_Mat extends Component {
  constructor(props) {
    super(props);
    this.state = {
      categorie: 'science',
      matiere: 'volvo'
    };
  }

  render() {
    const { categorie, matiere } = this.state;

    let matieres = [];

    if (categorie === 'science') {
      matieres = ['Mathématiques', 'Physique', 'Chimie'];
    } else if (categorie === 'economie') {
      matieres = ['Économie', 'Comptabilité', 'Gestion'];
    } else if (categorie === 'literrature') {
      matieres = ['Français', 'Anglais', 'Espagnol'];
    }

    return (
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <Text style={{ marginRight: 5 }}>Categorie :</Text>
          <Picker
            selectedValue={categorie}
            style={{ backgroundColor: '#D8F0FB', fontSize: 17, marginTop: 5 }}
            onValueChange={(itemValue) =>
              this.setState({ categorie: itemValue })
            }
          >
            <Picker.Item label="Science" value="science" />
            <Picker.Item label="Economie" value="economie" />
            <Picker.Item label="Literrature" value="literrature" />
          </Picker>
        </View>
        <View>
          <Text style={{ marginRight: 5 }}>Matiere :</Text>
          <Picker
            selectedValue={matiere}
            style={{ backgroundColor: '#D8F0FB', fontSize: 17, marginTop: 5 }}
            onValueChange={(itemValue) =>
              this.setState({ matiere: itemValue })
            }
          >
            {matieres.map((item, index) => (
              <Picker.Item label={item} value={item} key={index} />
            ))}
          </Picker>
        </View>
      </View>
    );
  }
}
