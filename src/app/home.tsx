import { router } from 'expo-router';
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

type Task = {
  id: number;
  title: string;
  course: string;
  due: string;
  priority: "High" | "Medium" | "Normal";
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "React Native UI Prototype",
    course: "Mobile Application Development",
    due: "Due Tomorrow, 11:59 PM",
    priority: "High",
  },
  {
    id: 2,
    title: "Database Design Report",
    course: "Database Systems",
    due: "Due Friday, Oct 27",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Data Structures Practice Set 4",
    course: "Data Structures",
    due: "Due Monday, Oct 30",
    priority: "Normal",
  },
];

const COLORS = {
  background: "#FAF8FF",
  surface: "#FFFFFF",
  surfaceLow: "#F2F3FF",
  surfaceContainer: "#EAEDFF",
  surfaceHigh: "#DAE2FD",
  primary: "#3525CD",
  primaryContainer: "#4F46E5",
  primaryFixed: "#E2DFFF",
  text: "#131B2E",
  muted: "#464555",
  secondary: "#5A5E69",
  tertiary: "#005CC6",
  error: "#BA1A1A",
  errorContainer: "#FFDAD6",
  onErrorContainer: "#93000A",
  border: "#C7C4D8",
};

function SectionHeading({
  title,
  action,
  onAction,
  dotColor = COLORS.primaryContainer,
}: {
  title: string;
  action: string;
  onAction: () => void;
  dotColor?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={styles.headingLeft}>
        <View style={[styles.headingDot, { backgroundColor: dotColor }]} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <Pressable onPress={onAction} hitSlop={8}>
        <Text style={styles.sectionAction}>{action}  ›</Text>
      </Pressable>
    </View>
  );
}

function MetricCard({
  icon,
  label,
  value,
  iconBackground,
  iconColor,
}: {
  icon: string;
  label: string;
  value: string;
  iconBackground: string;
  iconColor: string;
}) {
  return (
    <View style={styles.metricCard}>
      <View style={[styles.metricIcon, { backgroundColor: iconBackground }]}>
        <Text style={[styles.metricIconText, { color: iconColor }]}>{icon}</Text>
      </View>
      <Text numberOfLines={1} style={styles.metricLabel}>
        {label}
      </Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function ScheduleCard({
  time,
  status,
  title,
  code,
  location,
  accent,
  highlighted,
}: {
  time: string;
  status: string;
  title: string;
  code: string;
  location: string;
  accent: string;
  highlighted?: boolean;
}) {
  return (
    <View style={styles.scheduleCard}>
      <View style={[styles.scheduleAccent, { backgroundColor: accent }]} />
      <View style={styles.scheduleContent}>
        <View style={styles.scheduleTop}>
          <Text style={styles.scheduleTime}>{time}</Text>
          <Text
            style={[
              styles.scheduleStatus,
              highlighted && styles.scheduleStatusActive,
            ]}
          >
            {highlighted ? "● " : ""}
            {status}
          </Text>
        </View>
        <Text style={styles.scheduleTitle}>{title}</Text>
        <View style={styles.scheduleMeta}>
          <Text style={styles.courseCode}>{code}</Text>
          <Text numberOfLines={1} style={styles.location}>
            ◉ {location}
          </Text>
        </View>
      </View>
    </View>
  );
}

function TaskCard({
  task,
  completed,
  onToggle,
}: {
  task: Task;
  completed: boolean;
  onToggle: () => void;
}) {
  const priorityStyle =
    task.priority === "High"
      ? styles.priorityHigh
      : task.priority === "Medium"
        ? styles.priorityMedium
        : styles.priorityNormal;

  return (
    <View style={styles.taskCard}>
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        accessibilityLabel={`Mark ${task.title} as ${completed ? "incomplete" : "complete"}`}
        style={[
          styles.checkbox,
          completed && styles.checkboxChecked,
        ]}
      >
        {completed ? <Text style={styles.checkmark}>✓</Text> : null}
      </Pressable>

      <View style={styles.taskContent}>
        <View style={styles.taskTitleRow}>
          <Text
            numberOfLines={2}
            style={[styles.taskTitle, completed && styles.taskTitleCompleted]}
          >
            {task.title}
          </Text>
          <Text style={[styles.priority, priorityStyle]}>{task.priority}</Text>
        </View>
        <Text numberOfLines={1} style={styles.taskCourse}>
          {task.course}
        </Text>
        <Text
          style={[
            styles.taskDue,
            task.priority === "High" && !completed && styles.taskDueUrgent,
          ]}
        >
          ◷  {completed ? "Completed" : task.due}
        </Text>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);

  const toggleTask = (id: number) => {
    setCompletedTasks((current) =>
      current.includes(id)
        ? current.filter((taskId) => taskId !== id)
        : [...current, id]
    );
  };

  const showComingSoon = (feature: string) => {
    Alert.alert(feature, `${feature} page is not connected yet.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brand}>
          <View style={styles.logoMark}>
            <Text style={styles.logoText}>S</Text>
          </View>
          <View>
            <Text style={styles.brandName}>StudyMate</Text>
            <Text style={styles.brandSubtitle}>Home</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={() => showComingSoon("Notifications")}
            style={styles.notificationButton}
            accessibilityLabel="Notifications"
          >
            <Text style={styles.notificationIcon}>♧</Text>
            <View style={styles.notificationDot} />
          </Pressable>
          <Pressable
            onPress={() => showComingSoon("Profile")}
            accessibilityLabel="Profile"
          >
            <Image
              source={{
                uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC8j45D4wCWHSFasMhziHBZLffitjk2bxJVVffBZjclGy6mb_OGfLIMaqupvu0BrSGNDnk_Yg8QeHgzt-Yf6Ivu4DMKURDBdQ02H-WO0vIfQoahWFZIjY20u2N_HarRD6cs4zvK2dNgokpK_AAjNBu-Akn7c3pOiKBb8Yfbg8RU18qyUd2Q2dXJViqK0UTXViyDbDHrmr0OUzEj8SZuccVEoJwEIOxOr1C52KCSltR4Eyk4bG--oE6",
              }}
              style={styles.avatar}
            />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Greeting */}
        <View style={styles.greetingRow}>
          <View style={styles.greetingText}>
            <Text style={styles.greetingTitle}>Good morning, Alex! 👋</Text>
            <Text style={styles.greetingSubtitle}>
              Thursday, Oct 24 • Fall Semester Week 8
            </Text>
          </View>
          <View style={styles.focusPill}>
            <View style={styles.focusDot} />
            <Text style={styles.focusText}>Focused</Text>
          </View>
        </View>

        {/* Summary metrics */}
        <View style={styles.metricsRow}>
          <MetricCard
            icon="▤"
            label="Today's Classes"
            value="3 Classes"
            iconBackground={COLORS.primaryFixed}
            iconColor={COLORS.primaryContainer}
          />
          <MetricCard
            icon="!"
            label="Pending Tasks"
            value="4 Due Soon"
            iconBackground={COLORS.surfaceHigh}
            iconColor={COLORS.secondary}
          />
          <MetricCard
            icon="✓"
            label="Done This Week"
            value="12 Tasks"
            iconBackground={COLORS.surfaceHigh}
            iconColor={COLORS.primary}
          />
        </View>

        {/* Weekly goal */}
        <View style={styles.goalCard}>
          <View style={styles.goalTop}>
            <View style={styles.goalInfo}>
              <View style={styles.goalIcon}>
                <Text style={styles.goalIconText}>◷</Text>
              </View>
              <View style={styles.goalTextWrap}>
                <Text style={styles.goalTitle}>Weekly Study Goal</Text>
                <Text style={styles.goalSubtitle}>Focus Target: 24h / week</Text>
              </View>
            </View>
            <View style={styles.goalNumbers}>
              <Text style={styles.goalPercent}>78%</Text>
              <Text style={styles.goalHours}>18.5 / 24 hrs</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>

          <View style={styles.encouragementRow}>
            <Text style={styles.encouragement}>
              ✓  On track! Just 2 study blocks left for today.
            </Text>
            <Pressable onPress={() => showComingSoon("Log time")}>
              <Text style={styles.logTime}>Log time</Text>
            </Pressable>
          </View>
        </View>

        {/* Schedule */}
        <View style={styles.section}>
          <SectionHeading
            title="Today's Schedule"
            action="See All"
            onAction={() => showComingSoon("Schedule")}
          />
          <View style={styles.cardList}>
            <ScheduleCard
              time="09:00 AM – 10:30 AM"
              status="In 20 mins"
              title="Mobile Application Development"
              code="CS 440"
              location="Room Turing 302"
              accent={COLORS.primaryContainer}
              highlighted
            />
            <ScheduleCard
              time="11:15 AM – 12:45 PM"
              status="Up next"
              title="Database Systems"
              code="CS 330"
              location="Room Lovelace 104"
              accent={COLORS.tertiary}
            />
            <ScheduleCard
              time="02:00 PM – 03:30 PM"
              status="Afternoon"
              title="Human-Computer Interaction"
              code="CS 380"
              location="Lab Design Studio B"
              accent={COLORS.secondary}
            />
          </View>
        </View>

        {/* Deadlines */}
        <View style={styles.section}>
          <SectionHeading
            title="Upcoming Deadlines"
            action="View Tasks"
            dotColor={COLORS.error}
            onAction={() => showComingSoon("Tasks")}
          />
          <View style={styles.cardList}>
            {initialTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                completed={completedTasks.includes(task.id)}
                onToggle={() => toggleTask(task.id)}
              />
            ))}
          </View>
        </View>

        {/* Study group */}
        <View style={styles.studyGroupCard}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBr5eDJCanSEi2JSeBoZquA0QwBs-PNLpod_FEki4ZjnID7j30L1JBuruffShiSHlrMu2lFimTHLWogoKBXtEfrhYfbudh0o01jG2-sg9qXIZLzNOZ-w6rrLtPIgRdaqdKC-iMrSuTTbFnqI0jEcYDcabcu-L9EKFj7kAw0A0ggiSxAf7AAwE7T0crpTqpNCezqCprzRswq_4D9xkHNQ_Fxusj5h4rGxCYM__5405urTOTQEokfwgzN",
            }}
            style={styles.studyGroupAvatar}
          />
          <View style={styles.studyGroupText}>
            <Text style={styles.studyGroupTitle}>Study Group: CS 440</Text>
            <Text style={styles.studyGroupSubtitle}>
              Meeting at Library 2F • 4:00 PM
            </Text>
          </View>
          <Pressable
            onPress={() => showComingSoon("Study Group")}
            style={styles.joinButton}
          >
            <Text style={styles.joinText}>Join</Text>
          </Pressable>
        </View>

        {/* Add task */}
        <Pressable
          onPress={() => showComingSoon("Add Task")}
          style={({ pressed }) => [
            styles.addTaskButton,
            pressed && styles.addTaskButtonPressed,
          ]}
        >
          <Text style={styles.addTaskIcon}>＋</Text>
          <Text style={styles.addTaskText}>Add Task</Text>
        </Pressable>
      </ScrollView>

      {/* Bottom navigation */}
      <View style={styles.bottomNav}>
        <NavItem icon="⌂" label="Home" active onPress={() => {}} />
        <NavItem
          icon="▦"
          label="Schedule"
          onPress={() => showComingSoon("Schedule")}
        />
        <NavItem
          icon="✓"
          label="Tasks"
          onPress={() => showComingSoon("Tasks")}
        />
        <NavItem
          icon="↗"
          label="Progress"
          onPress={() => showComingSoon("Progress")}
        />
        <NavItem
          icon="♙"
          label="Profile"
          onPress={() => showComingSoon("Profile")}
        />
      </View>
    </SafeAreaView>
  );
}

function NavItem({
  icon,
  label,
  active,
  onPress,
}: {
  icon: string;
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.navItem}>
      <Text style={[styles.navIcon, active && styles.navActive]}>{icon}</Text>
      <Text style={[styles.navLabel, active && styles.navActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDue, setNewDue] = useState('');

  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  function toggleTask(id: string) {
    setTasks(current =>
      current.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function openAddTask() {
    setNewTitle('');
    setNewDue('');
    setModalVisible(true);
  }

  function addTask() {
    const title = newTitle.trim();
    const due = newDue.trim();

    if (!title) {
      Alert.alert(
        'Task Title Required',
        'Please enter a title for your task.'
      );
      return;
    }

    const task: Task = {
      id: `${Date.now()}-${Math.random()}`,
      title,
      due: due || 'No deadline set',
      completed: false,
    };

    setTasks(current => [...current, task]);
    setModalVisible(false);
    setNewTitle('');
    setNewDue('');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.brand}>StudyMate</Text>
            <Text style={styles.greeting}>
              Good morning, Student!
            </Text>
            <Text style={styles.tagline}>
              Ready to study today?
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Today's Overview
        </Text>

        <View style={styles.stats}>
          <View style={[styles.statCard, styles.purple]}>
            <Text style={styles.statNumber}>
              {classes.length}
            </Text>
            <Text style={styles.statLabel}>Classes</Text>
          </View>

          <View style={[styles.statCard, styles.orange]}>
            <Text style={styles.statNumber}>
              {pendingCount}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>

          <View style={[styles.statCard, styles.green]}>
            <Text style={styles.statNumber}>
              {completedCount}
            </Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Upcoming Classes
          </Text>

          <Pressable onPress={() => router.push('/schedule')}>
            <Text style={styles.seeAll}>See All ›</Text>
          </Pressable>
          </View>

        {classes.map(item => (
          <Pressable
            key={item.id}
            style={styles.card}
            onPress={() =>
              router.push({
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
              <Text style={styles.cardTitle}>{item.subject}</Text>
              <Text style={styles.muted}>{item.room}</Text>
              <Text style={styles.classTime}>{item.time}</Text>
            </View>

            <Text style={styles.classTime}>›</Text>
          </Pressable>
        ))}

        <View style={styles.taskHeading}>
          <Text style={styles.sectionTitle}>My Tasks</Text>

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

        {tasks.map(task => (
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
                {task.due}
              </Text>
            </View>
          </Pressable>
        ))}

        <Text style={styles.footer}>
          Small steps every day lead to big results.
        </Text>
      </ScrollView>

      <View style={styles.bottomNav}>
        <Pressable onPress={() => router.replace('/home')}>
          <Text style={styles.activeNav}>⌂ Home</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/schedule')}>
          <Text style={styles.navItem}>▦ Schedule</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/home')}>
          <Text style={styles.navItem}>✓ Tasks</Text>
        </Pressable>

        <Pressable onPress={() => Alert.alert('Profile', 'Profile page coming soon!')}>
          <Text style={styles.navItem}>○ Profile</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/progress&statistic')}>
          <Text style={styles.navItem}>↗ Progress</Text>
        </Pressable>
      </View>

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
              placeholder="e.g. Finish programming assignment"
              placeholderTextColor="#94A3B8"
              value={newTitle}
              onChangeText={setNewTitle}
              autoFocus
              maxLength={100}
              returnKeyType="next"
            />

            <Text style={styles.inputLabel}>
              Deadline
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="e.g. Due tomorrow or Friday"
              placeholderTextColor="#94A3B8"
              value={newDue}
              onChangeText={setNewDue}
              maxLength={60}
              returnKeyType="done"
              onSubmitEditing={addTask}
            />

            <Text style={styles.helperText}>
              Leave the deadline blank if it is not set.
            </Text>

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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 24,
  },
  header: {
    backgroundColor: '#4F46E5',
    borderRadius: 22,
    padding: 22,
    marginBottom: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 18,
  },
  greeting: {
    color: '#E0E7FF',
    fontSize: 14,
  },
  tagline: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 7,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4F46E5',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 18,
    marginBottom: 14,
  },
  stats: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
  },
  purple: { backgroundColor: '#EDE9FE' },
  orange: { backgroundColor: '#FFEDD5' },
  green: { backgroundColor: '#D1FAE5' },
  statNumber: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 12,
    color: '#475569',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emoji: {
    fontSize: 25,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  muted: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
  },
  classTime: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },
  taskHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counter: {
    color: '#4F46E5',
    fontSize: 12,
    marginTop: 18,
    marginBottom: 14,
  },
  addTaskButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  addTaskButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  strikethrough: {
    color: '#94A3B8',
    textDecorationLine: 'line-through',
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 20,
    marginBottom: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  activeNav: {
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 11,
  },
  navItem: {
    color: '#64748B',
    fontSize: 11,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
  },
  modalTitle: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 22,
  },
  inputLabel: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#0F172A',
    fontSize: 14,
    marginBottom: 18,
  },
  helperText: {
    color: '#64748B',
    fontSize: 12,
    marginTop: -8,
    marginBottom: 18,
  },
  submitButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
  cancelButton: {
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  cancelButtonText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '700',
  },
});
