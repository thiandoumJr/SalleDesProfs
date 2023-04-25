import axios from 'axios';
import config from './config';
import {AsyncStorage} from '@react-native-async-storage/async-storage';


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
  
  export const updateProfesseur = async (id, token, data) => {
    try {
      // Récupération des informations du professeur
      const professeur = await getProfesseurById(id, token);
      console.log('getting professeur ',professeur);
      // Fusion des données existantes et des nouvelles données
      const updatedData = { ...professeur, ...data };
      console.log('updated data dans api.js',updatedData);
      // Envoi de la requête PUT avec les données mises à jour
      const response = await api.put(`professeurs/${id}/`, updatedData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
  
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };

export default api;
