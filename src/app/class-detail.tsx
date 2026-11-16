import { router, useLocalSearchParams } from 'expo-router';

import {
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ClassDetailScreen() {
  const { id, subject, room, time } = useLocalSearchParams<{
    id: string;
    subject: string;
    room: string;
    time: string;
  }>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>‹ Back</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.emoji}>📚</Text>

        <Text style={styles.title}>
          {subject}
        </Text>

        <Text style={styles.description}>
          Class Information
        </Text>

        <View style={styles.info}>
          <Text style={styles.label}>Class ID</Text>
          <Text style={styles.value}>{id}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>Schedule</Text>
          <Text style={styles.value}>{time}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>{room}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  backButton: {
    marginBottom: 25,
  },
  backText: {
    color: '#4F46E5',
    fontSize: 17,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emoji: {
    fontSize: 45,
    marginBottom: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F172A',
  },
  description: {
    color: '#64748B',
    marginTop: 8,
    marginBottom: 25,
  },
  info: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 15,
  },
  label: {
    color: '#64748B',
    fontSize: 13,
    marginBottom: 5,
  },
  value: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
}); 
