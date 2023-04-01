import axios from 'axios';
import config from './config';
import AsyncStorage from '@react-native-async-storage/async-storage';


const api = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const registerProfesseur = async (prenom, nom, username, password) => {
  const response = await api.post('professeurs/', { prenom, nom, username, password });
  return response.data;
};
export const user_login = async (username, password) => {
    try {
      const response = await api.post('login/', { username, password });
      console.log(response.data)
      return response.data;
    } catch (error) {
      return error.response.data;
    }
  };
  // export const getProfilData = async (accessToken) => {
  //   try {
  //     const response = await api.get('profil/', {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`
  //       }
  //     });
  //     return response.data;
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  export const getProfesseurById = async (id, token) => {
    try {
      const response = await api.get(`professeurs/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error) {
      return error.response.data;
    }
  };
  

export default api;
