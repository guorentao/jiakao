import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { useState } from 'react'
import { Link } from 'expo-router'

export default function PracticeScreen() {
  const [selectedSubject, setSelectedSubject] = useState(1)

  const chapters = [
    { id: 1, name: '道路交通安全法律法规', count: 320 },
    { id: 2, name: '交通信号', count: 180 },
    { id: 3, name: '安全行车文明驾驶', count: 200 },
    { id: 4, name: '机动车驾驶操作相关', count: 150 },
    { id: 5, name: '地方题库', count: 150 },
  ]

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>章节练习</Text>
      </View>

      {/* 科目切换 */}
      <View style={styles.subjectTabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedSubject === 1 && styles.tabActive
          ]}
          onPress={() => setSelectedSubject(1)}
        >
          <Text style={[
            styles.tabText,
            selectedSubject === 1 && styles.tabTextActive
          ]}>科目一</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedSubject === 4 && styles.tabActive
          ]}
          onPress={() => setSelectedSubject(4)}
        >
          <Text style={[
            styles.tabText,
            selectedSubject === 4 && styles.tabTextActive
          ]}>科目四</Text>
        </TouchableOpacity>
      </View>

      {/* 章节列表 */}
      <View style={styles.content}>
        {chapters.map(chapter => (
          <TouchableOpacity key={chapter.id} style={styles.chapterCard}>
            <View>
              <Text style={styles.chapterName}>{chapter.name}</Text>
              <Text style={styles.chapterCount}>{chapter.count} 题</Text>
            </View>
            <Link href={`/practice/${chapter.id}`} asChild>
              <TouchableOpacity style={styles.startButton}>
                <Text style={styles.startButtonText}>开始练习</Text>
              </TouchableOpacity>
            </Link>
          </TouchableOpacity>
        ))}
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
  content: {
    padding: 16,
  },
  chapterCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chapterName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  chapterCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  startButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  startButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
})
