
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const periods = ['This Week', 'This Month', 'Semester'];

const productivity = [
  { day: 'Mon', hours: 3.5 },
  { day: 'Tue', hours: 4.2 },
  { day: 'Wed', hours: 2.8 },
  { day: 'Thu', hours: 5.0 },
  { day: 'Fri', hours: 3.0 },
  { day: 'Sat', hours: 2.0 },
  { day: 'Sun', hours: 1.5 },
];

const courses = [
  {
    code: 'CS-408',
    name: 'Mobile App Development',
    milestones: '4 of 5 milestones completed',
    progress: 85,
  },
  {
    code: 'CS-312',
    name: 'Database Systems',
    milestones: '3 of 4 milestones completed',
    progress: 70,
  },
  {
    code: 'DES-204',
    name: 'Human-Computer Interaction',
    milestones: '3 of 3 milestones completed',
    progress: 90,
  },
  {
    code: 'CS-201',
    name: 'Data Structures & Algorithms',
    milestones: '2 of 4 milestones completed',
    progress: 50,
  },
];

export default function ProgressScreen() {
  const [selectedPeriod, setSelectedPeriod] =
    useState('This Week');

  const totalHours = productivity.reduce(
    (total, item) => total + item.hours,
    0
  );

  const averageHours = (
    totalHours / productivity.length
  ).toFixed(2);

  function handleNavigation(page: string) {
    if (page === 'home') {
      router.replace('/home');
    } else if (page === 'schedule') {
      router.push('/schedule');
    } else if (page === 'tasks') {
      router.push('/home');
    } else if (page === 'profile') {
      Alert.alert(
        'Profile',
        'Profile page is coming soon!'
      );
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.brandContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>S</Text>
          </View>

          <View>
            <Text style={styles.brand}>StudyMate</Text>
            <Text style={styles.brandSubtitle}>Progress</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={styles.headerButton}
            onPress={() =>
              Alert.alert(
                'Notifications',
                'You are all caught up!'
              )
            }
          >
            <Text style={styles.headerIcon}>♧</Text>
          </Pressable>

          <Pressable
            style={styles.avatar}
            onPress={() => handleNavigation('profile')}
          >
            <Text style={styles.avatarText}>S</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Page Heading */}
        <View style={styles.heading}>
          <Text style={styles.pageTitle}>
            Study Progress & Insights
          </Text>

          <Text style={styles.subtitle}>
            Real-time academic momentum & workload health
          </Text>
        </View>

        {/* Period Selector */}
        <View style={styles.periodContainer}>
          {periods.map(period => (
            <Pressable
              key={period}
              onPress={() => setSelectedPeriod(period)}
              style={[
                styles.periodButton,
                selectedPeriod === period &&
                  styles.selectedPeriod,
              ]}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period &&
                    styles.selectedPeriodText,
                ]}
              >
                {period}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Motivational Banner */}
        <View style={styles.motivationCard}>
          <View style={styles.fireIcon}>
            <Text style={styles.fireText}>🔥</Text>
          </View>

          <View style={styles.motivationContent}>
            <Text style={styles.motivationTitle}>
              Great momentum, Student! ✨
            </Text>

            <Text style={styles.motivationDescription}>
              You've completed 80% of your weekly tasks
              ahead of Friday. Keep this focus going for
              your React Native prototype!
            </Text>
          </View>
        </View>

        {/* KPI Statistics */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>TOTAL TASKS</Text>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statDescription}>
              Assigned this cycle
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>COMPLETED</Text>
            <Text style={styles.statIcon}>✅</Text>
            <View style={styles.numberRow}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.greenText}>67%</Text>
            </View>
            <Text style={styles.greenText}>
              ↗ +15% vs last week
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>PENDING</Text>
            <Text style={styles.statIcon}>⏳</Text>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.tertiaryText}>
              ● On healthy track
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>OVERDUE</Text>
            <Text style={styles.statIcon}>⚠️</Text>
            <Text style={styles.overdueNumber}>1</Text>
            <Text style={styles.overdueText}>
              ● Needs attention
            </Text>
          </View>
        </View>

        {/* Productivity Chart */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            Weekly Study Productivity
          </Text>

          <View style={styles.hoursRow}>
            <Text style={styles.hoursNumber}>22.2h</Text>
            <Text style={styles.hoursGoal}>
              / 25h weekly goal
            </Text>
          </View>

          <View style={styles.chartLegend}>
            <View style={styles.legendDot} />
            <Text style={styles.legendText}>
              Goal 4.0h/day
            </Text>
          </View>

          <View style={styles.chart}>
            {productivity.map(item => (
              <View key={item.day} style={styles.barColumn}>
                <Text style={styles.barValue}>
                  {item.hours}h
                </Text>

                <View style={styles.barArea}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${(item.hours / 5) * 100}%`,
                      },
                      item.day === 'Thu' &&
                        styles.peakBar,
                    ]}
                  />
                </View>

                <Text
                  style={[
                    styles.dayLabel,
                    item.day === 'Thu' &&
                      styles.peakLabel,
                  ]}
                >
                  {item.day}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.chartFooter}>
            <Text style={styles.footerLabel}>
              Daily Average
            </Text>
            <Text style={styles.footerValue}>
              {averageHours} hrs / day
            </Text>
          </View>
        </View>

        {/* Course Breakdown */}
        <View style={styles.courseSection}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>
              Course Breakdown
            </Text>

            <Pressable
              onPress={() =>
                Alert.alert(
                  'Course Details',
                  'Detailed course information coming soon!'
                )
              }
            >
              <Text style={styles.seeAll}>View details</Text>
            </Pressable>
          </View>

          {courses.map(course => (
            <View key={course.code} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <View style={styles.courseInfo}>
                  <Text style={styles.courseCode}>
                    {course.code}
                  </Text>

                  <Text style={styles.courseName}>
                    {course.name}
                  </Text>
                </View>

                <Text style={styles.coursePercentage}>
                  {course.progress}%
                </Text>
              </View>

              <Text style={styles.milestoneText}>
                {course.milestones}
              </Text>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${course.progress}%` },
                    course.progress === 90 &&
                      styles.completedFill,
                  ]}
                />
              </View>
            </View>
          ))}
        </View>

        {/* Study Pod */}
        <View style={styles.studyPod}>
          <View style={styles.studyPodIcon}>
            <Text style={styles.studyPodEmoji}>👥</Text>
          </View>

          <View style={styles.studyPodInfo}>
            <Text style={styles.studyPodTitle}>
              Study Pod: CS Juniors
            </Text>

            <Text style={styles.studyPodDescription}>
              Rank #2 this week for total focus hours
            </Text>
          </View>

          <Text style={styles.trophy}>🏆</Text>
        </View>

        <Text style={styles.bottomMessage}>
          Every small step brings you closer to your goals.
        </Text>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <NavItem
          icon="⌂"
          label="Home"
          onPress={() => handleNavigation('home')}
        />

        <NavItem
          icon="▦"
          label="Schedule"
          onPress={() => handleNavigation('schedule')}
        />

        <NavItem
          icon="✓"
          label="Tasks"
          onPress={() => handleNavigation('tasks')}
        />

        <NavItem
          icon="↗"
          label="Progress"
          active
          onPress={() => {}}
        />

        <NavItem
          icon="○"
          label="Profile"
          onPress={() => handleNavigation('profile')}
        />
      </View>
    </SafeAreaView>
  );
}

// Reusable Navigation Component
function NavItem({
  icon,
  label,
  active = false,
  onPress,
}: {
  icon: string;
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.navItem}
      onPress={onPress}
    >
      <Text
        style={[
          styles.navIcon,
          active && styles.activeNavText,
        ]}
      >
        {icon}
      </Text>

      <Text
        style={[
          styles.navLabel,
          active && styles.activeNavText,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8FF',
  },
  header: {
    height: 65,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAF8FF',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEDFF',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  brand: {
    fontSize: 16,
    fontWeight: '800',
    color: '#131B2E',
  },
  brandSubtitle: {
    fontSize: 11,
    color: '#777587',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerButton: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#EAEDFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    fontSize: 20,
    color: '#464555',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E2DFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#3525CD',
    fontWeight: '800',
  },
  content: {
    padding: 18,
    paddingBottom: 35,
    gap: 18,
  },
  heading: {
    gap: 6,
  },
  pageTitle: {
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '800',
    color: '#131B2E',
  },
  subtitle: {
    fontSize: 12,
    color: '#646477',
    lineHeight: 18,
  },
  periodContainer: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 25,
    backgroundColor: '#E2E7FF',
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 22,
    alignItems: 'center',
  },
  selectedPeriod: {
    backgroundColor: '#4F46E5',
  },
  periodText: {
    fontSize: 11,
    color: '#464555',
    fontWeight: '600',
  },
  selectedPeriodText: {
    color: '#FFFFFF',
  },
  motivationCard: {
    backgroundColor: '#E2DFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  fireIcon: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fireText: {
    fontSize: 22,
  },
  motivationContent: {
    flex: 1,
    gap: 7,
  },
  motivationTitle: {
    color: '#25206D',
    fontWeight: '800',
    fontSize: 14,
  },
  motivationDescription: {
    color: '#464555',
    fontSize: 12,
    lineHeight: 19,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    minHeight: 135,
    borderWidth: 1,
    borderColor: '#EAEDFF',
  },
  statLabel: {
    color: '#646477',
    fontSize: 10,
    fontWeight: '800',
  },
  statIcon: {
    fontSize: 18,
    marginTop: 9,
  },
  statNumber: {
    color: '#131B2E',
    fontSize: 27,
    fontWeight: '800',
    marginTop: 5,
  },
  statDescription: {
    color: '#777587',
    fontSize: 11,
    marginTop: 3,
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greenText: {
    color: '#059669',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 5,
  },
  tertiaryText: {
    color: '#2563A6',
    fontSize: 11,
    marginTop: 5,
  },
  overdueNumber: {
    color: '#BA1A1A',
    fontSize: 27,
    fontWeight: '800',
    marginTop: 5,
  },
  overdueText: {
    color: '#BA1A1A',
    fontSize: 11,
    marginTop: 5,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAEDFF',
  },
  sectionTitle: {
    fontSize: 17,
    color: '#131B2E',
    fontWeight: '800',
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 12,
  },
  hoursNumber: {
    color: '#4F46E5',
    fontSize: 24,
    fontWeight: '800',
  },
  hoursGoal: {
    color: '#777587',
    fontSize: 12,
  },
  chartLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: '#4F46E5',
  },
  legendText: {
    color: '#646477',
    fontSize: 10,
  },
  chart: {
    height: 180,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 15,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barValue: {
    fontSize: 9,
    color: '#646477',
    marginBottom: 5,
  },
  barArea: {
    height: 120,
    width: '65%',
    justifyContent: 'flex-end',
    backgroundColor: '#F2F3FF',
    borderRadius: 7,
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    backgroundColor: '#A5A0F5',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
  peakBar: {
    backgroundColor: '#4F46E5',
  },
  dayLabel: {
    color: '#646477',
    fontSize: 10,
    marginTop: 8,
  },
  peakLabel: {
    color: '#4F46E5',
    fontWeight: '800',
  },
  chartFooter: {
    borderTopWidth: 1,
    borderTopColor: '#EAEDFF',
    marginTop: 16,
    paddingTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerLabel: {
    color: '#777587',
    fontSize: 12,
  },
  footerValue: {
    color: '#131B2E',
    fontSize: 12,
    fontWeight: '800',
  },
  courseSection: {
    gap: 12,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '700',
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EAEDFF',
    gap: 11,
  },
  courseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  courseInfo: {
    flex: 1,
    gap: 5,
  },
  courseCode: {
    color: '#4F46E5',
    backgroundColor: '#E2DFFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 10,
    fontWeight: '800',
  },
  courseName: {
    color: '#131B2E',
    fontSize: 13,
    fontWeight: '700',
  },
  coursePercentage: {
    color: '#4F46E5',
    fontWeight: '800',
    fontSize: 15,
  },
  milestoneText: {
    color: '#777587',
    fontSize: 11,
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#E2E7FF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4F46E5',
    borderRadius: 10,
  },
  completedFill: {
    backgroundColor: '#059669',
  },
  studyPod: {
    backgroundColor: '#E2E7FF',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  studyPodIcon: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  studyPodEmoji: {
    fontSize: 21,
  },
  studyPodInfo: {
    flex: 1,
    gap: 5,
  },
  studyPodTitle: {
    color: '#131B2E',
    fontSize: 12,
    fontWeight: '800',
  },
  studyPodDescription: {
    color: '#646477',
    fontSize: 10,
  },
  trophy: {
    fontSize: 23,
  },
  bottomMessage: {
    color: '#777587',
    textAlign: 'center',
    fontSize: 11,
    marginVertical: 5,
  },
  bottomNav: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEDFF',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 3,
  },
  navIcon: {
    color: '#777587',
    fontSize: 21,
  },
  navLabel: {
    color: '#777587',
    fontSize: 10,
  },
  activeNavText: {
    color: '#4F46E5',
    fontWeight: '800',
  },
});
