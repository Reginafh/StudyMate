import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// ===============================
// TYPES
// ===============================

type Task = {
  id: string;
  title: string;
  due: string;
  completed: boolean;
};

type ClassItem = {
  id: string;
  subject: string;
  room: string;
  time: string;
};

// ===============================
// INITIAL DATA
// ===============================

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Finish programming assignment',
    due: 'Due tomorrow',
    completed: false,
  },
  {
    id: '2',
    title: 'Review lecture notes',
    due: 'Today',
    completed: true,
  },
  {
    id: '3',
    title: 'Prepare presentation',
    due: 'Due Friday',
    completed: false,
  },
];

const classes: ClassItem[] = [
  {
    id: '1',
    subject: 'Data Structures',
    room: 'Room A203',
    time: '09:00 - 10:30 AM',
  },
  {
    id: '2',
    subject: 'Database Systems',
    room: 'Room B105',
    time: '01:00 - 02:30 PM',
  },
];

// ===============================
// MAIN HOME SCREEN
// ===============================

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDue, setNewDue] = useState('');

  const router = useRouter();

  const { username } = useLocalSearchParams<{
    username?: string;
  }>();

  const displayName = 
    typeof username === 'string' && username.trim()
      ? username.trim()
      : 'Student';

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  // Toggle task completion
  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Add task modal
  function openAddTask() {
    setNewTitle('');
    setNewDue('');
    setModalVisible(true);
  }

  // Save new task
  function addTask() {
    const title = newTitle.trim();

    if (!title) {
      Alert.alert(
        'Task Title Required',
        'Please enter a task title.'
      );
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title,
      due: newDue.trim() || 'No deadline set',
      completed: false,
    };

    setTasks((current) => [...current, newTask]);

    setModalVisible(false);
    setNewTitle('');
    setNewDue('');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F7FF"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>StudyMate</Text>
            <Text style={styles.greeting}>
              Good morning, {displayName}!
            </Text>
            <Text style={styles.tagline}>
              Ready to study today?
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        {/* TODAY OVERVIEW */}
        <Text style={styles.sectionTitle}>
          Today's Overview
        </Text>

        <View style={styles.stats}>

          <View style={[styles.statCard, styles.purple]}>
            <Text style={styles.statNumber}>
              {classes.length}
            </Text>
            <Text style={styles.statLabel}>
              Classes
            </Text>
          </View>

          <View style={[styles.statCard, styles.orange]}>
            <Text style={styles.statNumber}>
              {pendingCount}
            </Text>
            <Text style={styles.statLabel}>
              Pending
            </Text>
          </View>

          <View style={[styles.statCard, styles.green]}>
            <Text style={styles.statNumber}>
              {completedCount}
            </Text>
            <Text style={styles.statLabel}>
              Completed
            </Text>
          </View>

        </View>

        {/* UPCOMING CLASSES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Upcoming Classes
          </Text>

          <Pressable
            onPress={() => router.push('/schedule')}
          >
            <Text style={styles.seeAll}>
              See All ›
            </Text>
          </Pressable>
        </View>

        {classes.map((item) => (
          <Pressable
            key={item.id}
            style={styles.card}
            onPress={() =>
              useRouter.push({
                pathname: '/class-detail',
                params: {
                  id: item.id,
                  subject: item.subject,
                  room: item.room,
                  time: item.time,
                },
              })
            }
          >
            <Text style={styles.emoji}>📚</Text>

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>
                {item.subject}
              </Text>

              <Text style={styles.muted}>
                {item.room}
              </Text>

              <Text style={styles.classTime}>
                {item.time}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        {/* MY TASKS */}
        <View style={styles.taskHeading}>
          <Text style={styles.sectionTitle}>
            My Tasks
          </Text>

          <Text style={styles.counter}>
            {completedCount}/{tasks.length} done
          </Text>
        </View>

        <Pressable
          style={styles.addTaskButton}
          onPress={openAddTask}
        >
          <Text style={styles.addTaskButtonText}>
            + Add Task
          </Text>
        </Pressable>

        {tasks.map((task) => (
          <Pressable
            key={task.id}
            onPress={() => toggleTask(task.id)}
            style={styles.card}
            accessibilityRole="checkbox"
            accessibilityState={{
              checked: task.completed,
            }}
          >
            <View
              style={[
                styles.checkbox,
                task.completed && styles.checked,
              ]}
            >
              {task.completed && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </View>

            <View style={styles.cardInfo}>
              <Text
                style={[
                  styles.cardTitle,
                  task.completed && styles.strikethrough,
                ]}
              >
                {task.title}
              </Text>

              <Text style={styles.muted}>
                {task.completed ? 'Completed' : task.due}
              </Text>
            </View>
          </Pressable>
        ))}

        {/* FOOTER */}
        <Text style={styles.footer}>
          Small steps every day lead to big results.
        </Text>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>

        <Pressable
          onPress={() => router.replace('/home')}
          style={styles.navButton}
        >
          <Text style={styles.activeNav}>⌂</Text>
          <Text style={styles.activeNavLabel}>Home</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/schedule')}
          style={styles.navButton}
        >
          <Text style={styles.navIcon}>▦</Text>
          <Text style={styles.navLabel}>Schedule</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/tasks')}
          style={styles.navButton}
        >
          <Text style={styles.navIcon}>✓</Text>
          <Text style={styles.navLabel}>Tasks</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/progress')}
          style={styles.navButton}
        >
          <Text style={styles.navIcon}>↗</Text>
          <Text style={styles.navLabel}>Progress</Text>
        </Pressable>

        <Pressable
          onPress={() =>
            Alert.alert('Profile', 'Profile coming soon!')
          }
          style={styles.navButton}
        >
          <Text style={styles.navIcon}>♙</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </Pressable>

      </View>

      {/* ADD TASK MODAL */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={
            Platform.OS === 'ios' ? 'padding' : undefined
          }
        >
          <View style={styles.modalCard}>

            <Text style={styles.modalTitle}>
              Create New Task
            </Text>

            <Text style={styles.inputLabel}>
              Task Title *
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="Enter your task"
              value={newTitle}
              onChangeText={setNewTitle}
              maxLength={100}
            />

            <Text style={styles.inputLabel}>
              Deadline
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="e.g. Due tomorrow or Friday"
              value={newDue}
              onChangeText={setNewDue}
              maxLength={60}
            />

            <Pressable
              style={styles.submitButton}
              onPress={addTask}
            >
              <Text style={styles.submitButtonText}>
                Add Task
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </Pressable>

          </View>
        </KeyboardAvoidingView>
      </Modal>

    </SafeAreaView>
  );
}

// ===============================
// STYLES
// ===============================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F8F7FF',
  },

  content: {
    padding: 20,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },

  brand: {
    fontSize: 17,
    fontWeight: '700',
    color: '#5145CD',
    marginBottom: 8,
  },

  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#202044',
  },

  tagline: {
    fontSize: 14,
    color: '#77778B',
    marginTop: 5,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#5145CD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#202044',
    marginBottom: 15,
  },

  stats: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },

  statCard: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 8,
    borderRadius: 15,
    alignItems: 'center',
  },

  purple: {
    backgroundColor: '#E8E4FF',
  },

  orange: {
    backgroundColor: '#FFF0DD',
  },

  green: {
    backgroundColor: '#DFF6E8',
  },

  statNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#29264F',
  },

  statLabel: {
    fontSize: 12,
    color: '#666477',
    marginTop: 5,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  seeAll: {
    color: '#5145CD',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEAF5',
  },

  emoji: {
    fontSize: 26,
    marginRight: 14,
  },

  cardInfo: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#252440',
  },

  muted: {
    fontSize: 13,
    color: '#88879A',
    marginTop: 5,
  },

  classTime: {
    fontSize: 12,
    color: '#5145CD',
    marginTop: 6,
    fontWeight: '600',
  },

  arrow: {
    fontSize: 24,
    color: '#5145CD',
  },

  taskHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  counter: {
    color: '#77778B',
    fontSize: 13,
    marginBottom: 15,
  },

  addTaskButton: {
    backgroundColor: '#5145CD',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },

  addTaskButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#A5A2B9',
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checked: {
    backgroundColor: '#5145CD',
    borderColor: '#5145CD',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  strikethrough: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },

  footer: {
    textAlign: 'center',
    color: '#9997AA',
    fontSize: 12,
    marginTop: 25,
    marginBottom: 10,
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EAE8F2',
  },

  navButton: {
    alignItems: 'center',
    flex: 1,
  },

  navIcon: {
    fontSize: 20,
    color: '#9290A4',
  },

  navLabel: {
    fontSize: 10,
    color: '#9290A4',
    marginTop: 4,
  },

  activeNav: {
    fontSize: 21,
    color: '#5145CD',
  },

  activeNavLabel: {
    fontSize: 10,
    color: '#5145CD',
    fontWeight: 'bold',
    marginTop: 4,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 20,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#252440',
    marginBottom: 22,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#45445D',
    marginBottom: 8,
  },

  textInput: {
    borderWidth: 1,
    borderColor: '#D9D6E8',
    borderRadius: 10,
    padding: 13,
    marginBottom: 18,
    color: '#252440',
  },

  submitButton: {
    backgroundColor: '#5145CD',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },

  cancelButtonText: {
    color: '#77778B',
    fontWeight: '600',
  },

});
