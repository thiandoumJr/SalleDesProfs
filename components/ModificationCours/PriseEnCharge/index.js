import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const options = ['Oui', 'Non'];

const ExampleComponent = ({ item }) => {
  const [selectedOption, setSelectedOption] = useState(options[0]);

  const handleOptionChange = (option) => {
    setSelectedOption(option);
  };

  return (
    <View style={{ flexDirection: 'column',marginTop:15 }}>
      <Icon name='human-male-child' size={25} color={'black'} />
      <View style={{ flexDirection: 'column' }}>
        <View style={{ flexDirection: 'column'}}>
          <Text style={{ color: 'black' }}>Prise en charge de tous les enfants</Text>
        </View>
        <View style={styles.viewPriseEnChargeEnfant}>
          <Picker
            selectedValue={selectedOption}
            onValueChange={handleOptionChange}
            style={{ width: 50,height:30, backgroundColor: '#D8F0FB', }}
          >
            {options.map((option) => (
              <Picker.Item label={option} value={option} key={option} />
            ))}
          </Picker>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewPriseEnChargeEnfant: {
    borderRadius: 5,
  },
});

export default ExampleComponent;
