import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, ActivityIndicator, TextInput, Switch } from 'react-native';
import { useState, useEffect } from 'react';
import { apiService, mockData } from './api';

export default function App() {
  const [currentTab, setCurrentTab] = useState('missions');
  const [missions, setMissions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [profile, setProfile] = useState({
    name: 'Samir Touati',
    email: 'samir.touati@tenex.fr',
    phone: '+33 6 12 34 56 78',
    skills: ['Maintenance industrielle', 'Automatisme', 'CNC'],
    zones: ['Grenoble (38)', 'Lyon (69)', 'Toulouse (31)'],
    disponible: true,
  });

  const [messages, setMessages] = useState([
    { id: 1, from: 'TENEX Support', message: 'Bienvenue sur la plateforme!', time: '10:30', unread: true },
    { id: 2, from: 'TechCorp Solutions', message: 'Mission confirmée pour demain', time: 'Hier', unread: false },
  ]);
  
  const TECHNICIAN_ID = 1;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [missionsData, statsData] = await Promise.all([
        apiService.getMissions(TECHNICIAN_ID).catch(() => mockData.missions),
        apiService.getStats(TECHNICIAN_ID).catch(() => mockData.stats),
      ]);
      setMissions(missionsData);
      setStats(statsData);
    } catch (err) {
      setMissions(mockData.missions);
      setStats(mockData.stats);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptMission = async (missionId) => {
    Alert.alert('✅ Mission acceptée!', 'Mode démo');
    setMissions(missions.filter(m => m.id !== missionId));
  };

  const handleRejectMission = async (missionId) => {
    Alert.alert('Mission refusée', 'Mode démo');
    setMissions(missions.filter(m => m.id !== missionId));
  };

  const renderMissionsScreen = () => (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>Bienvenue, Samir! 👋</Text>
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
            <TouchableOpacity style={styles.btnPrimary} onPress={() => handleAcceptMission(mission.id)}>
              <Text style={styles.btnPrimaryText}>✓ Accepter</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => handleRejectMission(mission.id)}>
              <Text style={styles.btnSecondaryText}>✗ Refuser</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );

  const renderProfileScreen = () => (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.title}>👤 Mon Profil</Text>
      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informations personnelles</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nom complet</Text>
          <TextInput 
            style={styles.input} 
            value={profile.name}
            onChangeText={(text) => setProfile({...profile, name: text})}
            placeholderTextColor="#64748b"
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput 
            style={styles.input} 
            value={profile.email}
            onChangeText={(text) => setProfile({...profile, email: text})}
            placeholderTextColor="#64748b"
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Téléphone</Text>
          <TextInput 
            style={styles.input} 
            value={profile.phone}
            onChangeText={(text) => setProfile({...profile, phone: text})}
            placeholderTextColor="#64748b"
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🛠️ Compétences</Text>
        <View style={styles.skillsRow}>
          {profile.skills.map((skill, idx) => (
            <View key={idx} style={styles.skillBadgeLarge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity style={styles.btnSecondary}>
          <Text style={styles.btnSecondaryText}>+ Ajouter une compétence</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📍 Zones d'intervention</Text>
        {profile.zones.map((zone, idx) => (
          <View key={idx} style={styles.zoneItem}>
            <Text style={styles.zoneText}>📍 {zone}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.btnSecondary}>
          <Text style={styles.btnSecondaryText}>+ Ajouter une zone</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={{flex: 1}}>
            <Text style={styles.sectionTitle}>Disponibilité</Text>
            <Text style={styles.text}>Recevoir des propositions de missions</Text>
          </View>
          <Switch
            value={profile.disponible}
            onValueChange={(val) => setProfile({...profile, disponible: val})}
            trackColor={{ false: '#1a6b52', true: '#A4D65E' }}
            thumbColor={profile.disponible ? '#fff' : '#94a3b8'}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.btnPrimary}>
        <Text style={styles.btnPrimaryText}>💾 Enregistrer les modifications</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const renderMessagesScreen = () => (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.title}>💬 Messages</Text>
      
      {messages.map(msg => (
        <TouchableOpacity key={msg.id} style={[styles.messageCard, msg.unread && styles.messageCardUnread]}>
          <View style={styles.messageHeader}>
            <Text style={styles.messageFrom}>{msg.from}</Text>
            <Text style={styles.messageTime}>{msg.time}</Text>
          </View>
          <Text style={styles.messageText}>{msg.message}</Text>
          {msg.unread && <View style={styles.unreadBadge}><Text style={styles.unreadText}>Nouveau</Text></View>}
        </TouchableOpacity>
      ))}

      <View style={styles.emptyState}>
        <Text style={styles.emptyIcon}>📧</Text>
        <Text style={styles.emptyTitle}>Messagerie TENEX</Text>
        <Text style={styles.emptyText}>Communiquez avec TENEX et vos clients</Text>
      </View>
    </ScrollView>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#A4D65E" />
        <Text style={{ color: '#94a3b8', marginTop: 16 }}>Chargement...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <Text style={styles.logo}>⚡ TENEX WORKFORCE</Text>
        <Text style={styles.subtitle}>Application Techniciens</Text>
      </View>

      {currentTab === 'missions' && renderMissionsScreen()}
      {currentTab === 'profile' && renderProfileScreen()}
      {currentTab === 'messages' && renderMessagesScreen()}

      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, currentTab === 'missions' && styles.tabActive]}
          onPress={() => setCurrentTab('missions')}
        >
          <Text style={styles.tabIcon}>🎯</Text>
          <Text style={[styles.tabText, currentTab === 'missions' && styles.tabTextActive]}>Missions</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, currentTab === 'profile' && styles.tabActive]}
          onPress={() => setCurrentTab('profile')}
        >
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={[styles.tabText, currentTab === 'profile' && styles.tabTextActive]}>Profil</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, currentTab === 'messages' && styles.tabActive]}
          onPress={() => setCurrentTab('messages')}
        >
          <Text style={styles.tabIcon}>💬</Text>
          <Text style={[styles.tabText, currentTab === 'messages' && styles.tabTextActive]}>Messages</Text>
          {messages.some(m => m.unread) && <View style={styles.notifDot} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a3d2e' },
  header: { paddingTop: 50, paddingBottom: 20, paddingHorizontal: 16, backgroundColor: '#0f5241', borderBottomWidth: 2, borderBottomColor: '#A4D65E', alignItems: 'center' },
  logo: { fontSize: 26, fontWeight: '800', color: '#A4D65E', marginBottom: 6, letterSpacing: 1.5 },
  subtitle: { fontSize: 11, color: '#b8d4a8', textTransform: 'uppercase', letterSpacing: 2, fontWeight: '600' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  card: { backgroundColor: '#0f5241', borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#1a6b52' },
  title: { fontSize: 28, fontWeight: '800', color: '#f1f5f9', marginBottom: 16 },
  text: { fontSize: 14, color: '#b8d4a8', marginBottom: 8 },
  badge: { backgroundColor: 'rgba(164, 214, 94, 0.2)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#A4D65E' },
  badgeText: { color: '#A4D65E', fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#f1f5f9', marginBottom: 12 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  statCard: { flex: 1, minWidth: '45%', backgroundColor: '#0f5241', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#1a6b52', alignItems: 'center' },
  statIcon: { fontSize: 32, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '800', color: '#A4D65E', marginBottom: 4 },
  statLabel: { fontSize: 11, color: '#b8d4a8', textTransform: 'uppercase' },
  missionCard: { backgroundColor: '#0f5241', borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#1a6b52' },
  missionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, alignItems: 'flex-start' },
  missionTitle: { fontSize: 18, fontWeight: '700', color: '#f1f5f9', marginBottom: 4 },
  company: { fontSize: 14, color: '#b8d4a8', marginBottom: 8 },
  matchBadgeContainer: { alignItems: 'center', backgroundColor: 'rgba(164, 214, 94, 0.15)', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: '#A4D65E' },
  matchBadge: { fontSize: 22, fontWeight: '800', color: '#A4D65E' },
  matchLabel: { fontSize: 9, color: '#b8d4a8', textTransform: 'uppercase', letterSpacing: 1 },
  desc: { fontSize: 15, color: '#d4e5cc', marginBottom: 12 },
  detailsBox: { backgroundColor: '#0a3d2e', borderRadius: 8, padding: 12, marginBottom: 12, gap: 6 },
  detail: { fontSize: 14, color: '#b8d4a8' },
  rate: { fontSize: 16, color: '#A4D65E', fontWeight: '800', marginTop: 4 },
  skillsRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  skillBadge: { backgroundColor: 'rgba(164, 214, 94, 0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: '#A4D65E' },
  skillBadgeLarge: { backgroundColor: 'rgba(164, 214, 94, 0.2)', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: '#A4D65E' },
  skillText: { color: '#A4D65E', fontSize: 13, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 12 },
  btnPrimary: { flex: 1, backgroundColor: '#A4D65E', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 8, shadowColor: '#A4D65E', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  btnPrimaryText: { color: '#0a3d2e', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  btnSecondary: { flex: 1, backgroundColor: '#0f5241', paddingVertical: 16, borderRadius: 12, alignItems: 'center', borderWidth: 2, borderColor: '#1a6b52', marginTop: 8 },
  btnSecondaryText: { color: '#f1f5f9', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, color: '#b8d4a8', marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: '#0a3d2e', borderRadius: 12, padding: 14, color: '#f1f5f9', fontSize: 16, borderWidth: 1, borderColor: '#1a6b52' },
  zoneItem: { backgroundColor: '#0a3d2e', borderRadius: 12, padding: 14, marginBottom: 8 },
  zoneText: { color: '#d4e5cc', fontSize: 15 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  messageCard: { backgroundColor: '#0f5241', borderRadius: 16, padding: 20, marginBottom: 12, borderWidth: 1, borderColor: '#1a6b52' },
  messageCardUnread: { borderColor: '#A4D65E', borderWidth: 2, backgroundColor: 'rgba(164, 214, 94, 0.05)' },
  messageHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  messageFrom: { fontSize: 16, fontWeight: '700', color: '#f1f5f9' },
  messageTime: { fontSize: 12, color: '#b8d4a8' },
  messageText: { fontSize: 15, color: '#d4e5cc', marginBottom: 8 },
  unreadBadge: { backgroundColor: '#A4D65E', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start' },
  unreadText: { color: '#0a3d2e', fontSize: 11, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#f1f5f9', marginBottom: 8 },
  emptyText: { fontSize: 14, color: '#b8d4a8', textAlign: 'center', paddingHorizontal: 20 },
  tabBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', backgroundColor: '#0f5241', borderTopWidth: 2, borderTopColor: '#A4D65E', paddingBottom: 20, paddingTop: 8 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  tabActive: { borderTopWidth: 3, borderTopColor: '#A4D65E', backgroundColor: 'rgba(164, 214, 94, 0.1)' },
  tabIcon: { fontSize: 24, marginBottom: 4 },
  tabText: { fontSize: 12, color: '#b8d4a8', fontWeight: '600' },
  tabTextActive: { color: '#A4D65E', fontWeight: '700' },
  notifDot: { position: 'absolute', top: 4, right: '30%', width: 8, height: 8, borderRadius: 4, backgroundColor: '#A4D65E' },
});
