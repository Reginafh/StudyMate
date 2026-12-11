
import { useRouter } from 'expo-router';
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

type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

type Task = {
  id: string;
  title: string;
  course: string;
  due: string;
  status: TaskStatus;
  overdue: boolean;
};

type FilterType = 'All' | TaskStatus;

// ===============================
// INITIAL TASK DATA
// ===============================

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Complete React Native Prototype',
    course: 'Mobile Application Development',
    due: 'Due yesterday',
    status: 'Pending',
    overdue: true,
  },
  {
    id: '2',
    title: 'Database Design Report',
    course: 'Database Systems',
    due: 'Due tomorrow',
    status: 'In Progress',
    overdue: false,
  },
  {
    id: '3',
    title: 'Practice Data Structures',
    course: 'Data Structures',
    due: 'Due Friday',
    status: 'Pending',
    overdue: false,
  },
  {
    id: '4',
    title: 'Human Computer Interaction Essay',
    course: 'Human Computer Interaction',
    due: 'Completed yesterday',
    status: 'Completed',
    overdue: false,
  },
  {
    id: '5',
    title: 'Review Lecture Notes',
    course: 'Mobile Application Development',
    due: 'Due next week',
    status: 'Completed',
    overdue: false,
  },
];

// ===============================
// MAIN TASKS SCREEN
// ===============================

export default function TasksScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [searchText, setSearchText] = useState('');
  const [activeFilter, setActiveFilter] =
    useState<FilterType>('All');

  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCourse, setNewCourse] = useState('');
  const [newDue, setNewDue] = useState('');

  // ===============================
  // TASK COUNTS
  // ===============================

  const completedCount = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const pendingCount = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length;

  const overdueCount = tasks.filter(
    (task) =>
      task.overdue && task.status !== 'Completed'
  ).length;

  // ===============================
  // FILTER AND SEARCH
  // ===============================

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchText.toLowerCase()) ||
      task.course.toLowerCase().includes(searchText.toLowerCase());

    const matchesFilter =
      activeFilter === 'All' ||
      task.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  // ===============================
  // CHANGE TASK STATUS
  // ===============================

  function cycleStatus(id: string) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== id) return task;

        let nextStatus: TaskStatus;

        if (task.status === 'Pending') {
          nextStatus = 'In Progress';
        } else if (task.status === 'In Progress') {
          nextStatus = 'Completed';
        } else {
          nextStatus = 'Pending';
        }

        return {
          ...task,
          status: nextStatus,
          overdue:
            nextStatus === 'Completed' ? false : task.overdue,
        };
      })
    );
  }

  // ===============================
  // ADD TASK
  // ===============================

  function openAddTask() {
    setNewTitle('');
    setNewCourse('');
    setNewDue('');
    setModalVisible(true);
  }

  function addTask() {
    const title = newTitle.trim();
    const course = newCourse.trim();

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
      course: course || 'General',
      due: newDue.trim() || 'No deadline set',
      status: 'Pending',
      overdue: false,
    };

    setTasks((current) => [newTask, ...current]);

    setActiveFilter('All');
    setSearchText('');
    setModalVisible(false);
  }

  // ===============================
  // STATUS STYLE
  // ===============================

  function getStatusStyle(status: TaskStatus) {
    switch (status) {
      case 'Pending':
        return styles.pendingBadge;
      case 'In Progress':
        return styles.progressBadge;
      case 'Completed':
        return styles.completedBadge;
    }
  }

  function getStatusTextStyle(status: TaskStatus) {
    switch (status) {
      case 'Pending':
        return styles.pendingText;
      case 'In Progress':
        return styles.progressText;
      case 'Completed':
        return styles.completedText;
    }
  }

  // ===============================
  // RENDER
  // ===============================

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
            <Text style={styles.pageTitle}>My Tasks</Text>
            <Text style={styles.subtitle}>
              Stay organized and get things done.
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        {/* WEEKLY STREAK */}

        <View style={styles.streakCard}>
          <View style={styles.streakTop}>
            <View>
              <Text style={styles.streakTitle}>
                Your Weekly Streak
              </Text>
              <Text style={styles.streakSubtitle}>
                Keep up the great work!
              </Text>
            </View>

            <Text style={styles.streakEmoji}>🔥</Text>
          </View>

          <View style={styles.streakDays}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(
              (day, index) => (
                <View key={index} style={styles.dayItem}>
                  <View
                    style={[
                      styles.dayCircle,
                      index < 5 && styles.dayCompleted,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayCheck,
                        index < 5 && styles.dayCheckActive,
                      ]}
                    >
                      {index < 5 ? '✓' : '·'}
                    </Text>
                  </View>

                  <Text style={styles.dayLabel}>{day}</Text>
                </View>
              )
            )}
          </View>

          <Text style={styles.streakFooter}>
            5 days of study activity this week
          </Text>
        </View>

        {/* TASK SUMMARY */}

        <Text style={styles.sectionTitle}>
          Task Overview
        </Text>

        <View style={styles.summaryGrid}>
          <View style={[styles.summaryCard, styles.purpleCard]}>
            <Text style={styles.summaryNumber}>
              {tasks.length}
            </Text>
            <Text style={styles.summaryLabel}>Total Tasks</Text>
          </View>

          <View style={[styles.summaryCard, styles.orangeCard]}>
            <Text style={styles.summaryNumber}>
              {pendingCount}
            </Text>
            <Text style={styles.summaryLabel}>Pending</Text>
          </View>

          <View style={[styles.summaryCard, styles.blueCard]}>
            <Text style={styles.summaryNumber}>
              {inProgressCount}
            </Text>
            <Text style={styles.summaryLabel}>In Progress</Text>
          </View>

          <View style={[styles.summaryCard, styles.greenCard]}>
            <Text style={styles.summaryNumber}>
              {completedCount}
            </Text>
            <Text style={styles.summaryLabel}>Completed</Text>
          </View>
        </View>

        {/* OVERDUE NOTICE */}

        {overdueCount > 0 && (
          <View style={styles.overdueNotice}>
            <Text style={styles.overdueIcon}>!</Text>
            <View style={styles.overdueInfo}>
              <Text style={styles.overdueTitle}>
                {overdueCount} Overdue Task
                {overdueCount > 1 ? 's' : ''}
              </Text>
              <Text style={styles.overdueDescription}>
                Remember to review your deadlines.
              </Text>
            </View>
          </View>
        )}

        {/* TASK LIST HEADER */}

        <View style={styles.taskHeading}>
          <View>
            <Text style={styles.sectionTitle}>
              Assignments
            </Text>
            <Text style={styles.taskSubtitle}>
              Manage your academic activities
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={openAddTask}
          >
            <Text style={styles.addButtonText}>+ Add</Text>
          </Pressable>
        </View>

        {/* SEARCH */}

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search tasks or courses..."
            placeholderTextColor="#9997AA"
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {searchText.length > 0 && (
            <Pressable onPress={() => setSearchText('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* FILTER BUTTONS */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {(
            ['All', 'Pending', 'In Progress', 'Completed'] as FilterType[]
          ).map((filter) => (
            <Pressable
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterButton,
                activeFilter === filter &&
                  styles.activeFilterButton,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter &&
                    styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* TASK CARDS */}

        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskCardTop}>
                <View style={styles.taskMain}>
                  <Text
                    style={[
                      styles.taskTitle,
                      task.status === 'Completed' &&
                        styles.taskCompletedTitle,
                    ]}
                  >
                    {task.title}
                  </Text>

                  <Text style={styles.courseName}>
                    {task.course}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    getStatusStyle(task.status),
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      getStatusTextStyle(task.status),
                    ]}
                  >
                    {task.status}
                  </Text>
                </View>
              </View>

              <View style={styles.taskCardBottom}>
                <View style={styles.dueContainer}>
                  <Text style={styles.dueIcon}>◷</Text>

                  <Text
                    style={[
                      styles.dueText,
                      task.overdue &&
                        task.status !== 'Completed' &&
                        styles.overdueDueText,
                    ]}
                  >
                    {task.status === 'Completed'
                      ? 'Completed'
                      : task.due}
                  </Text>
                </View>

                <Pressable
                  onPress={() => cycleStatus(task.id)}
                  style={styles.statusAction}
                >
                  <Text style={styles.statusActionText}>
                    {task.status === 'Pending'
                      ? 'Start Task ›'
                      : task.status === 'In Progress'
                      ? 'Mark Done ✓'
                      : 'Reopen ↻'}
                  </Text>
                </Pressable>
              </View>

              {task.overdue && task.status !== 'Completed' && (
                <Text style={styles.overdueLabel}>
                  OVERDUE
                </Text>
              )}
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyTitle}>
              No tasks found
            </Text>
            <Text style={styles.emptyDescription}>
              Try another search or change the filter.
            </Text>
          </View>
        )}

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
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.navLabel}>Home</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/schedule')}
          style={styles.navButton}
        >
          <Text style={styles.navIcon}>▦</Text>
          <Text style={styles.navLabel}>Schedule</Text>
        </Pressable>

        <Pressable
          onPress={() => router.replace('/tasks')}
          style={styles.navButton}
        >
          <Text style={styles.activeNavIcon}>✓</Text>
          <Text style={styles.activeNavLabel}>Tasks</Text>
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
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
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
              placeholder="Enter your task title"
              placeholderTextColor="#9997AA"
              value={newTitle}
              onChangeText={setNewTitle}
              maxLength={100}
            />

            <Text style={styles.inputLabel}>
              Course
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="Enter course name"
              placeholderTextColor="#9997AA"
              value={newCourse}
              onChangeText={setNewCourse}
              maxLength={80}
            />

            <Text style={styles.inputLabel}>
              Deadline
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="e.g. Due Friday"
              placeholderTextColor="#9997AA"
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
    marginBottom: 24,
  },

  brand: {
    fontSize: 16,
    fontWeight: '700',
    color: '#5145CD',
    marginBottom: 7,
  },

  pageTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#202044',
  },

  subtitle: {
    fontSize: 13,
    color: '#77778B',
    marginTop: 5,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#5145CD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  streakCard: {
    backgroundColor: '#5145CD',
    borderRadius: 18,
    padding: 18,
    marginBottom: 26,
  },

  streakTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  streakTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  streakSubtitle: {
    color: '#E3DFFF',
    fontSize: 12,
    marginTop: 5,
  },

  streakEmoji: {
    fontSize: 30,
  },

  streakDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  dayItem: {
    alignItems: 'center',
  },

  dayCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dayCompleted: {
    backgroundColor: '#FFFFFF',
  },

  dayCheck: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  dayCheckActive: {
    color: '#5145CD',
  },

  dayLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 6,
  },

  streakFooter: {
    color: '#E3DFFF',
    fontSize: 11,
    marginTop: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#202044',
  },

  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 14,
    marginBottom: 20,
  },

  summaryCard: {
    width: '48%',
    flexGrow: 1,
    padding: 15,
    borderRadius: 14,
  },

  purpleCard: {
    backgroundColor: '#E8E4FF',
  },

  orangeCard: {
    backgroundColor: '#FFF0DD',
  },

  blueCard: {
    backgroundColor: '#E2EDFF',
  },

  greenCard: {
    backgroundColor: '#DFF6E8',
  },

  summaryNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#29264F',
  },

  summaryLabel: {
    fontSize: 12,
    color: '#666477',
    marginTop: 4,
  },

  overdueNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },

  overdueIcon: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#FEE2E2',
    color: '#DC2626',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontWeight: 'bold',
    marginRight: 12,
  },

  overdueInfo: {
    flex: 1,
  },

  overdueTitle: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: 'bold',
  },

  overdueDescription: {
    color: '#991B1B',
    fontSize: 11,
    marginTop: 3,
  },

  taskHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  taskSubtitle: {
    fontSize: 12,
    color: '#88879A',
    marginTop: 5,
  },

  addButton: {
    backgroundColor: '#5145CD',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  buttonPressed: {
    opacity: 0.75,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E4F0',
    borderRadius: 12,
    paddingHorizontal: 13,
    minHeight: 48,
    marginBottom: 15,
  },

  searchIcon: {
    color: '#77778B',
    fontSize: 23,
    marginRight: 9,
  },

  searchInput: {
    flex: 1,
    color: '#252440',
    fontSize: 13,
    paddingVertical: 10,
  },

  clearSearch: {
    color: '#77778B',
    fontSize: 16,
    padding: 5,
  },

  filterContainer: {
    gap: 8,
    paddingBottom: 16,
  },

  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E4F0',
  },

  activeFilterButton: {
    backgroundColor: '#5145CD',
    borderColor: '#5145CD',
  },

  filterText: {
    color: '#77778B',
    fontSize: 12,
    fontWeight: '600',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ECEAF5',
  },

  taskCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },

  taskMain: {
    flex: 1,
  },

  taskTitle: {
    color: '#252440',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },

  taskCompletedTitle: {
    color: '#999999',
    textDecorationLine: 'line-through',
  },

  courseName: {
    color: '#88879A',
    fontSize: 11,
    marginTop: 6,
  },

  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 9,
    borderRadius: 8,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },

  pendingBadge: {
    backgroundColor: '#FFF0DD',
  },

  pendingText: {
    color: '#C26A16',
  },

  progressBadge: {
    backgroundColor: '#E2EDFF',
  },

  progressText: {
    color: '#3566B8',
  },

  completedBadge: {
    backgroundColor: '#DFF6E8',
  },

  completedText: {
    color: '#218653',
  },

  taskCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0EEF5',
    gap: 8,
  },

  dueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  dueIcon: {
    color: '#88879A',
    fontSize: 16,
    marginRight: 6,
  },

  dueText: {
    color: '#88879A',
    fontSize: 11,
  },

  overdueDueText: {
    color: '#DC2626',
    fontWeight: '700',
  },

  statusAction: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    backgroundColor: '#F0EEFF',
    borderRadius: 8,
  },

  statusActionText: {
    color: '#5145CD',
    fontSize: 10,
    fontWeight: '700',
  },

  overdueLabel: {
    color: '#DC2626',
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 10,
    letterSpacing: 0.5,
  },

  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 30,
    alignItems: 'center',
    marginTop: 5,
  },

  emptyEmoji: {
    fontSize: 35,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#252440',
  },

  emptyDescription: {
    fontSize: 12,
    color: '#88879A',
    textAlign: 'center',
    marginTop: 6,
  },

  footer: {
    textAlign: 'center',
    color: '#9997AA',
    fontSize: 12,
    marginTop: 20,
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

  activeNavIcon: {
    fontSize: 20,
    color: '#5145CD',
  },

  navLabel: {
    fontSize: 10,
    color: '#9290A4',
    marginTop: 4,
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
    padding: 22,
    borderRadius: 20,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#252440',
    marginBottom: 20,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#45445D',
    marginBottom: 7,
  },

  textInput: {
    borderWidth: 1,
    borderColor: '#D9D6E8',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    color: '#252440',
    fontSize: 13,
  },

  submitButton: {
    backgroundColor: '#5145CD',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },

  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  cancelButton: {
    padding: 13,
    alignItems: 'center',
    marginTop: 5,
  },

  cancelButtonText: {
    color: '#77778B',
    fontWeight: '600',
  },
});
