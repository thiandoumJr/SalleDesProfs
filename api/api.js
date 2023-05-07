import axios from 'axios';
import config from './config';
import {useAsyncStorage } from '@react-native-async-storage/async-storage';


const api = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const registerProfesseur = async (first_name, last_name, username, password) => {
  const response = await api.post('professors/', { first_name, last_name, username, password });
  return response.data;
};

export const user_login = async (username, password) => {
  const { setItem } = useAsyncStorage('token');
  try {
    const response = await api.post('api-token-auth/', { username, password });
    const token = response.data.token;
    const userId = response.data.id; // <-- Récupère l'ID du professeur
    await setItem(JSON.stringify({ token, userId })); // <-- Stocke le token et l'ID dans le stockage asynchrone
    console.log(token);
    console.log(userId); // <-- Affiche l'ID du professeur dans la console
    return response.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};


export const getProfesseurById = async (id, token) => {
  try {
    const response = await api.get(`professors/${id}/`, {
      headers: {
        Authorization: `Token ${token}` // <-- Ajoute le token dans les en-têtes
      },
    });
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
export const registerEcole = async (nom, aliases, token) => {
  try {
    const response = await api.post('ecoles/', { nom, aliases }, {
      headers: {
        Authorization: `Token ${token}` // <-- Ajoute le token dans les en-têtes
      },
    });
    return response.data;
  } catch (error) {
    console.error(error);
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
      const response = await api.put(`professors/${id}/`, updatedData, {
        headers: {
          Authorization: `Token ${token}` // <-- Ajoute le token dans les en-têtes
        },
      });
  
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };
  export const ajouterCours = async (nom,mensualite, visibilite, champsToutLesEnfants, plan, classes_concernees, token) => {
    try {
      const response = await api.post('cours/', {
        nom,
        mensualite,
        visibilite,
        champsToutLesEnfants,
        plan,
        classes_concernees,
      }, {
        headers: {
          Authorization: `Token ${token}`
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };
  
  export const ajouteClasse = async (classe, rang, aliases, token) => {
    try {
      console.log('donnees classe',classe,rang,aliases,token)
      const response = await api.post('classes/create/', {
        classe,
        rang,
        aliases,
      }, {
        headers: {
          Authorization: `Token ${token}`
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  };
  
  
  
  
export default api;
