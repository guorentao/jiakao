import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { useState } from 'react'
import { Link } from 'expo-router'

export default function ExamScreen() {
  const [examType, setExamType] = useState('subject1')

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>模拟考试</Text>
      </View>

      {/* 科目切换 */}
      <View style={styles.subjectTabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            examType === 'subject1' && styles.tabActive
          ]}
          onPress={() => setExamType('subject1')}
        >
          <Text style={[
            styles.tabText,
            examType === 'subject1' && styles.tabTextActive
          ]}>科目一</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            examType === 'subject4' && styles.tabActive
          ]}
          onPress={() => setExamType('subject4')}
        >
          <Text style={[
            styles.tabText,
            examType === 'subject4' && styles.tabTextActive
          ]}>科目四</Text>
        </TouchableOpacity>
      </View>

      {/* 考试说明 */}
      <View style={styles.rulesCard}>
        <Text style={styles.rulesTitle}>考试规则</Text>
        <View style={styles.rules}>
          <Text style={styles.rule}>✅ 科目一：100 道题，90 分及格，45 分钟</Text>
          <Text style={styles.rule}>✅ 科目四：50 道题，90 分及格，45 分钟</Text>
          <Text style={styles.rule}>✅ 判断题 40 道，单选题 60 道</Text>
          <Text style={styles.rule}>✅ 答完自动交卷，显示成绩</Text>
        </View>
      </View>

      {/* 开始考试按钮 */}
      <Link href="/exam/detail" asChild>
        <TouchableOpacity style={styles.startExamButton}>
          <Text style={styles.startExamButtonText}>开始考试</Text>
        </TouchableOpacity>
      </Link>

      {/* 历史记录 */}
      <View style={styles.historyCard}>
        <Text style={styles.historyTitle}>考试记录</Text>
        <Text style={styles.emptyText}>暂无考试记录</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subjectTabs: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 16,
    padding: 4,
    borderRadius: 12,
  },
  tab: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#3b82f6',
  },
  tabText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6b7280',
  },
  tabTextActive: {
    color: 'white',
  },
  rulesCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rulesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  rules: {
    gap: 8,
  },
  rule: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 22,
  },
  startExamButton: {
    backgroundColor: '#3b82f6',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  startExamButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  historyCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  emptyText: {
    color: '#9ca3af',
    textAlign: 'center',
    paddingVertical: 20,
  },
})
