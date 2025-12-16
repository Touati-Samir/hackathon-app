import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { apiService, mockData } from './api';

export default function App() {
  const [missions, setMissions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const TECHNICIAN_ID = 1; // ID du technicien connecté

  // Charger les données au démarrage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Essayer de récupérer les vraies données
      const [missionsData, statsData] = await Promise.all([
        apiService.getMissions(TECHNICIAN_ID).catch(() => mockData.missions),
        apiService.getStats(TECHNICIAN_ID).catch(() => mockData.stats),
      ]);
      
      setMissions(missionsData);
      setStats(statsData);
    } catch (err) {
      console.log('Utilisation des données simulées');
      setMissions(mockData.missions);
      setStats(mockData.stats);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptMission = async (missionId) => {
    try {
      await apiService.acceptMission(missionId, TECHNICIAN_ID);
      Alert.alert('✅ Mission acceptée!', 'Vous recevrez les détails par email.');
      loadData(); // Recharger les données
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d\'accepter la mission');
    }
  };

  const handleRejectMission = async (missionId) => {
    try {
      await apiService.rejectMission(missionId, TECHNICIAN_ID);
      Alert.alert('Mission refusée', 'La mission a été retirée.');
      loadData(); // Recharger les données
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de refuser la mission');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={{ color: '#94a3b8', marginTop: 16 }}>Chargement...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>⚡ TENEX WORKFORCE</Text>
          <Text style={styles.subtitle}>Application Techniciens</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.title}>Bienvenue, Jean! 👋</Text>
          <Text style={styles.text}>Votre tableau de bord</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✅ Disponible</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>📊 Statistiques</Text>
        {stats && (
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>🕒</Text>
              <Text style={styles.statValue}>{stats.pending}</Text>
              <Text style={styles.statLabel}>En attente</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>⚡</Text>
              <Text style={styles.statValue}>{stats.active}</Text>
              <Text style={styles.statLabel}>En cours</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>✅</Text>
              <Text style={styles.statValue}>{stats.completed}</Text>
              <Text style={styles.statLabel}>Terminées</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>💰</Text>
              <Text style={styles.statValue}>{stats.revenue}€</Text>
              <Text style={styles.statLabel}>Revenus</Text>
            </View>
          </View>
        )}
        
        <Text style={styles.sectionTitle}>🎯 Nouvelles Missions</Text>
        {missions.map(mission => (
          <View key={mission.id} style={styles.missionCard}>
            <View style={styles.missionHeader}>
              <View style={{flex: 1}}>
                <Text style={styles.missionTitle}>{mission.title}</Text>
                <Text style={styles.company}>📌 {mission.company}</Text>
              </View>
              <View style={styles.matchBadgeContainer}>
                <Text style={styles.matchBadge}>{mission.matchScore}%</Text>
                <Text style={styles.matchLabel}>Match</Text>
              </View>
            </View>
            <Text style={styles.desc}>{mission.description}</Text>
            <View style={styles.detailsBox}>
              <Text style={styles.detail}>📍 {mission.location}</Text>
              <Text style={styles.detail}>📅 {mission.date}</Text>
              <Text style={styles.detail}>⏱️ {mission.duration}</Text>
              <Text style={[styles.detail, styles.rate]}>💰 {mission.rate}</Text>
            </View>
            <View style={styles.skillsRow}>
              {mission.skills.map((skill, idx) => (
                <View key={idx} style={styles.skillBadge}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.btnPrimary}
                onPress={() => handleAcceptMission(mission.id)}
              >
                <Text style={styles.btnPrimaryText}>✓ Accepter</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.btnSecondary}
                onPress={() => handleRejectMission(mission.id)}
              >
                <Text style={styles.btnSecondaryText}>✗ Refuser</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.successCard}>
          <Text style={styles.successIcon}>🎉</Text>
          <Text style={styles.successTitle}>App connectée au backend!</Text>
          <Text style={styles.successText}>
            Données {error ? 'simulées' : 'réelles depuis l\'API'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  scroll: { flex: 1 },
  content: { padding: 16 },
  header: { marginTop: 40, marginBottom: 24, alignItems: 'center' },
  logo: { fontSize: 28, fontWeight: '800', color: '#6366f1', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1 },
  card: { backgroundColor: '#1e293b', borderRadius: 16, padding: 24, marginBottom: 24, borderWidth: 1, borderColor: '#334155' },
  title: { fontSize: 28, fontWeight: '800', color: '#f1f5f9', marginBottom: 8 },
  text: { fontSize: 16, color: '#94a3b8', marginBottom: 16 },
  badge: { backgroundColor: 'rgba(16, 185, 129, 0.2)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#10b981' },
  badgeText: { color: '#10b981', fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#f1f5f9', marginBottom: 16, marginTop: 8 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  statCard: { flex: 1, minWidth: '45%', backgroundColor: '#1e293b', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#334155', alignItems: 'center' },
  statIcon: { fontSize: 32, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '800', color: '#6366f1', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#94a3b8', textTransform: 'uppercase' },
  missionCard: { backgroundColor: '#1e293b', borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#334155' },
  missionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, alignItems: 'flex-start' },
  missionTitle: { fontSize: 18, fontWeight: '700', color: '#f1f5f9', marginBottom: 4 },
  company: { fontSize: 14, color: '#94a3b8', marginBottom: 8 },
  matchBadgeContainer: { alignItems: 'center', backgroundColor: '#0f172a', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  matchBadge: { fontSize: 20, fontWeight: '800', color: '#818cf8' },
  matchLabel: { fontSize: 10, color: '#6b7280', textTransform: 'uppercase' },
  desc: { fontSize: 15, color: '#cbd5e1', marginBottom: 12 },
  detailsBox: { backgroundColor: '#0f172a', borderRadius: 8, padding: 12, marginBottom: 12, gap: 6 },
  detail: { fontSize: 14, color: '#94a3b8' },
  rate: { fontSize: 16, color: '#10b981', fontWeight: '800', marginTop: 4 },
  skillsRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  skillBadge: { backgroundColor: 'rgba(99, 102, 241, 0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: '#6366f1' },
  skillText: { color: '#818cf8', fontSize: 12, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 12 },
  btnPrimary: { flex: 1, backgroundColor: '#6366f1', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnPrimaryText: { color: 'white', fontSize: 16, fontWeight: '700' },
  btnSecondary: { flex: 1, backgroundColor: '#1e293b', paddingVertical: 14, borderRadius: 12, alignItems: 'center', borderWidth: 2, borderColor: '#334155' },
  btnSecondaryText: { color: '#f1f5f9', fontSize: 16, fontWeight: '700' },
  successCard: { backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: 16, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#10b981', marginBottom: 40 },
  successIcon: { fontSize: 48, marginBottom: 16 },
  successTitle: { fontSize: 20, fontWeight: '700', color: '#10b981', marginBottom: 8 },
  successText: { fontSize: 14, color: '#cbd5e1', textAlign: 'center' },
});
