// Dans App.js, remplacez les fonctions handleAcceptMission et handleRejectMission:

const handleAcceptMission = async (missionId) => {
  try {
    await apiService.acceptMission(missionId, TECHNICIAN_ID);
    Alert.alert('✅ Mission acceptée!', 'Vous recevrez les détails par email.');
  } catch (error) {
    // Mode démo: accepter quand même si pas de backend
    Alert.alert('✅ Mission acceptée!', 'Mode démo: La mission a été acceptée (backend non connecté).');
    // Retirer la mission de la liste
    setMissions(missions.filter(m => m.id !== missionId));
  }
};

const handleRejectMission = async (missionId) => {
  try {
    await apiService.rejectMission(missionId, TECHNICIAN_ID);
    Alert.alert('Mission refusée', 'La mission a été retirée.');
  } catch (error) {
    // Mode démo: refuser quand même si pas de backend
    Alert.alert('Mission refusée', 'Mode démo: La mission a été refusée.');
    // Retirer la mission de la liste
    setMissions(missions.filter(m => m.id !== missionId));
  }
};
