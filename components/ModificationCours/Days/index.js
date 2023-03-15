import React, { Component } from 'react';
import { View, Text, Button } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Foundation from 'react-native-vector-icons/Foundation';

const DAYS_OF_WEEK = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

class AvailabilityPicker extends Component {
  constructor(props) {
    super(props);
    this.state = {
      availability: [
        {
          day: 'Lundi',
          startTime: '08h',
          endTime: '22h'
        }
      ]
    };
  }

  addAvailability = () => {
    const { availability } = this.state;
    this.setState({
      availability: [
        ...availability,
        {
          day: 'Lundi',
          startTime: '08h',
          endTime: '22h'
        }
      ]
    });
  }

  render() {
    const { availability } = this.state;

    return (
      <View style={{marginTop:20}}>
        <View style={{flexDirection:'row',alignItems:'center'}}>
            <Foundation name='calendar' size={25} style={{color:'black',}} />
            <Text style={{color:'black',fontSize:18,marginLeft:5}}>Horaire</Text>
        </View>
        {availability.map((item, index) => (
          <View key={index} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ width: 100 }}>
              <Text style={{ marginRight: 5 }}>Jour :</Text>
              <Picker
                selectedValue={item.day}
                style={{ backgroundColor: '#D8F0FB', fontSize: 17, marginTop: 5 }}
                onValueChange={(day) => {
                  const newAvailability = [...availability];
                  newAvailability[index].day = day;
                  this.setState({ availability: newAvailability });
                }}
              >
                {DAYS_OF_WEEK.map((day, index) => (
                  <Picker.Item label={day} value={day} key={index} />
                ))}
              </Picker>
            </View>
            <View style={{ width: 50 }}>
              <Text style={{ marginRight: 5 }}>De :</Text>
              <Picker
                selectedValue={item.startTime}
                style={{ backgroundColor: '#D8F0FB', fontSize: 17, marginTop: 5 }}
                onValueChange={(startTime) => {
                  const newAvailability = [...availability];
                  newAvailability[index].startTime = startTime;
                  this.setState({ availability: newAvailability });
                }}
              >
                {Array.from({ length: 15 }, (_, i) => i + 8).map((hour) => (
                  <Picker.Item label={`${hour.toString().padStart(2, '0')}h`} value={`${hour.toString().padStart(2, '0')}h`} key={hour} />
                ))}
              </Picker>
            </View>
            <View style={{ width: 50 }}>
              <Text style={{ marginRight: 5 }}>à :</Text>
              <Picker
                selectedValue={item.endTime}
                style={{ backgroundColor: '#D8F0FB', fontSize: 17, marginTop: 5 }}
                onValueChange={(endTime) => {
                  const newAvailability = [...availability];
                  newAvailability[index].endTime = endTime;
                  this.setState({ availability: newAvailability });
                }}
              >
                {Array.from({ length: 15 }, (_, i) => i + 8).map((hour) => (
                  <Picker.Item label={`${hour.toString().padStart(2, '0')}h`} value={`${hour.toString().padStart(2, '0')}h`} key={hour} />
                ))}
              </Picker>
            </View>
          </View>
        ))}
        <View style={{marginTop:10,justifyContent:'center'}}>
            <Button title="Ajouter un horaire" onPress={this.addAvailability} />
        </View>
      </View>
    );
  }
}

export default AvailabilityPicker;
