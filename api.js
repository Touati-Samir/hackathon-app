import axios from 'axios';

// Configuration de l'API
const API_BASE_URL = 'http://172.20.10.10:5000'; // Changez selon votre backend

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
      title: 'Maintenance préventive machines CNC',
      company: 'Schneider Electric',
      location: 'Grenoble (38)',
      date: '20-22 Décembre 2024',
      duration: '3 jours',
      rate: '520€/jour',
      status: 'pending',
      description: 'Maintenance préventive d\'un parc de 5 machines CNC. Vérification des systèmes hydrauliques et électriques.',
      skills: ['Maintenance industrielle', 'CNC', 'Hydraulique'],
      matchScore: 95
    },
    {
      id: 2,
      title: 'Installation automate Siemens S7-1200',
      company: 'Thales Group',
      location: 'Toulouse (31)',
      date: '18-19 Décembre 2024',
      duration: '2 jours',
      rate: '480€/jour',
      status: 'pending',
      description: 'Installation et programmation d\'un automate Siemens S7-1200 pour ligne de production.',
      skills: ['Automatisme', 'Siemens', 'Programmation'],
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
    name: 'Samir Touati',
    email: 'samir.touati@tenex.fr',
    phone: '+33 6 12 34 56 78',
    skills: ['Maintenance industrielle', 'Automatisme', 'CNC', 'Siemens', 'Hydraulique', 'Pneumatique'],
    availability: 'Disponible',
    rating: 4.8,
    missionsCompleted: 24
  }
};

export default api;
