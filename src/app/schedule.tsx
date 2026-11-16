
import { router } from 'expo-router';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const scheduleData = [
  {
    id: '1',
    day: 'Monday',
    subject: 'Data Structures',
    time: '09:00 - 10:30 AM',
    room: 'Room A203',
    icon: '📚',
  },
  {
    id: '2',
    day: 'Monday',
    subject: 'Database Systems',
    time: '01:00 - 02:30 PM',
    room: 'Room B105',
    icon: '💻',
  },
  {
    id: '3',
    day: 'Tuesday',
    subject: 'Computer Networks',
    time: '10:00 - 11:30 AM',
    room: 'Room C201',
    icon: '🌐',
  },
  {
    id: '4',
    day: 'Wednesday',
    subject: 'Software Engineering',
    time: '09:00 - 10:30 AM',
    room: 'Room A102',
    icon: '📝',
  },
  {
    id: '5',
    day: 'Thursday',
    subject: 'Computer Vision',
    time: '01:00 - 02:30 PM',
    room: 'Room B204',
    icon: '📷',
  },
];

export default function ScheduleScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>‹ Back to Home</Text>
        </Pressable>

        <Text style={styles.brand}>StudyMate</Text>
        <Text style={styles.title}>My Schedule</Text>
        <Text style={styles.subtitle}>
          Keep track of your weekly classes.
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            {scheduleData.length}
          </Text>
          <Text style={styles.summaryLabel}>
            Scheduled Classes
          </Text>
        </View>

        {scheduleData.map((item) => (
          <View key={item.id} style={styles.scheduleCard}>
            <View style={styles.dayBadge}>
              <Text style={styles.dayText}>{item.day}</Text>
            </View>

            <View style={styles.classRow}>
              <Text style={styles.icon}>{item.icon}</Text>

              <View style={styles.classInfo}>
                <Text style={styles.subject}>
                  {item.subject}
                </Text>

                <Text style={styles.time}>
                  🕒 {item.time}
                </Text>

                <Text style={styles.room}>
                  📍 {item.room}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <Text style={styles.footer}>
          Stay organized and make every study session count!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  backButton: {
    marginBottom: 25,
  },
  backText: {
    color: '#4F46E5',
    fontSize: 15,
    fontWeight: '700',
  },
  brand: {
    color: '#4F46E5',
    fontSize: 17,
    fontWeight: '800',
  },
  title: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 10,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 6,
    marginBottom: 22,
  },
  summaryCard: {
    backgroundColor: '#4F46E5',
    padding: 22,
    borderRadius: 18,
    marginBottom: 24,
  },
  summaryNumber: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
  },
  summaryLabel: {
    color: '#E0E7FF',
    fontSize: 13,
    marginTop: 4,
  },
  scheduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dayBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 14,
  },
  dayText: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '800',
  },
  classRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  icon: {
    fontSize: 30,
  },
  classInfo: {
    flex: 1,
  },
  subject: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
  },
  time: {
    color: '#4F46E5',
    fontSize: 13,
    marginTop: 8,
  },
  room: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },
  footer: {
    color: '#94A3B8',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 18,
  },
});
