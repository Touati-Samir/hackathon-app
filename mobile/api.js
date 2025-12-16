import axios from 'axios';

// Configuration de l'API
const API_BASE_URL = 'http://localhost:5000'; // Changez selon votre backend

// Instance axios configurée
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Services API
export const apiService = {
  // Récupérer les missions pour un technicien
  getMissions: async (technicianId) => {
    try {
      const response = await api.get(`/advertisement/technician/${technicianId}`);
      return response.data;
    } catch (error) {
      console.error('Erreur getMissions:', error);
      throw error;
    }
  },

  // Récupérer le profil du technicien
  getTechnicianProfile: async (technicianId) => {
    try {
      const response = await api.get(`/people/${technicianId}`);
      return response.data;
    } catch (error) {
      console.error('Erreur getTechnicianProfile:', error);
      throw error;
    }
  },

  // Accepter une mission
  acceptMission: async (missionId, technicianId) => {
    try {
      const response = await api.post(`/advertisement/${missionId}/accept`, {
        technicianId,
      });
      return response.data;
    } catch (error) {
      console.error('Erreur acceptMission:', error);
      throw error;
    }
  },

  // Refuser une mission
  rejectMission: async (missionId, technicianId) => {
    try {
      const response = await api.post(`/advertisement/${missionId}/reject`, {
        technicianId,
      });
      return response.data;
    } catch (error) {
      console.error('Erreur rejectMission:', error);
      throw error;
    }
  },

  // Mettre à jour le profil
  updateProfile: async (technicianId, profileData) => {
    try {
      const response = await api.put(`/people/${technicianId}`, profileData);
      return response.data;
    } catch (error) {
      console.error('Erreur updateProfile:', error);
      throw error;
    }
  },

  // Récupérer les statistiques
  getStats: async (technicianId) => {
    try {
      const response = await api.get(`/reports/technician/${technicianId}`);
      return response.data;
    } catch (error) {
      console.error('Erreur getStats:', error);
      throw error;
    }
  },
};

// Données de simulation (fallback si l'API ne répond pas)
export const mockData = {
  missions: [
    {
      id: 1,
      title: 'Installation électrique - Bureau Paris 15',
      company: 'TechCorp Solutions',
      location: 'Paris 15ème',
      date: '2025-12-20',
      duration: '2 jours',
      rate: '450€/jour',
      status: 'pending',
      description: 'Installation complète du système électrique',
      skills: ['Électricité', 'Installation'],
      matchScore: 95
    },
    {
      id: 2,
      title: 'Maintenance climatisation - Hôtel',
      company: 'HotelGroup France',
      location: 'Marseille Centre',
      date: '2025-12-18',
      duration: '1 jour',
      rate: '380€/jour',
      status: 'pending',
      description: 'Maintenance préventive climatisation',
      skills: ['Climatisation', 'Maintenance'],
      matchScore: 88
    },
  ],
  stats: {
    pending: 2,
    active: 1,
    completed: 24,
    revenue: 18750
  },
  profile: {
    id: 1,
    name: 'Jean Dupont',
    email: 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    skills: ['Électricité', 'Plomberie', 'Climatisation'],
    availability: 'Disponible',
    rating: 4.8,
    missionsCompleted: 24
  }
};

export default api;
