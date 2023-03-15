import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import CheckBox from 'expo-checkbox';

const CollegeClassesScreen = () => {
  const [isTakingCollegeStudents, setIsTakingCollegeStudents] = useState(false);
  const [classData, setClassData] = useState({
    '4ème': false,
    '5ème': false,
    '3ème': false,
    '6ème': false,
  });

  const handleCollegeStudentsChange = (value) => {
    setIsTakingCollegeStudents(value);
    if (!value) {
      setClassData({
        '4ème': false,
        '5ème': false,
        '3ème': false,
        '6ème': false,
      });
    }
  };

  const handleClassChange = (value, name) => {
    const newClasses = { ...classData };
    newClasses[name] = value;
    setClassData(newClasses);
  };
  const handleSaveButtonPress = (classes) => {
    console.log('Classes sélectionnées:', classes);
  };
  
  const renderClasses = () => {
    return (
        <View>
        {Object.keys(classData).map((name, index) => (
          <View key={index} style={styles.checkboxContainer}>
            <CheckBox
              value={classData[name]}
              onValueChange={(value) => handleClassChange(value, name)}
            />
            <Text style={styles.checkboxLabel}>{name}</Text>
          </View>
        ))}
      </View>
      
    );
  };

  return (
    <View style={styles.container}>
        
      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isTakingCollegeStudents}
          onValueChange={handleCollegeStudentsChange}
        />
        <Text style={styles.checkboxLabel}>
          Collège
        </Text>
      </View>
      {isTakingCollegeStudents && (
        <>
         <View style={{flexDirection:'column',marginRight:25}}>
            <Text style={styles.classesLabel}>Classes :</Text>
            {renderClasses()}
            {/* <Button title="Enregistrer" onPress={handleSaveButtonPress} /> */}
        </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection:'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxLabel: {
    marginLeft: 8,
    fontSize: 17,
  },
  classesLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 20,
  },
});

export default CollegeClassesScreen;
