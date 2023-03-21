import React, { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const ProfilePicture = () => {
  const [image, setImage] = useState('https://via.placeholder.com/150');

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setImage(result.uri);
      // La nouvelle image a été sélectionnée avec succès
      // Vous pouvez maintenant télécharger la nouvelle image sur votre serveur ou la stocker localement
    }
  };

  return (
    <View style={styles.profile}>
      <TouchableOpacity onPress={pickImage}>
        <Image source={{ uri: image }} style={styles.profilePicture} />
      </TouchableOpacity>
    </View>
  );
};

const styles = {
  profile: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop:10,
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 75,
  },
};

export default ProfilePicture;
