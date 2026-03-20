import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { Link } from 'expo-router'
import { useState, useEffect } from 'react'

export default function HomeScreen() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // 检查登录状态
    const checkLogin = async () => {
      try {
        const token = await AsyncStorage.getItem('token')
        const userData = await AsyncStorage.getItem('user')
        if (token && userData) {
          setUser(JSON.parse(userData))
        }
      } catch (error) {
        console.error('检查登录状态失败:', error)
      }
    }
    checkLogin()
  }, [])

  return (
    <ScrollView style={styles.container}>
      {/* 欢迎卡片 */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>🚗 万通驾考</Text>
            <Text style={styles.subtitle}>专业驾考培训平台</Text>
          </View>
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.loginButton}>
              <Text style={styles.loginButtonText}>
                {user ? user.nickname : '登录'}
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      {/* 功能入口 */}
      <View style={styles.grid}>
        <Link href="/practice" asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardIcon}>📚</Text>
            <Text style={styles.cardTitle}>章节练习</Text>
            <Text style={styles.cardDesc}>按章节系统学习</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/exam" asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardIcon}>📝</Text>
            <Text style={styles.cardTitle}>模拟考试</Text>
            <Text style={styles.cardDesc}>全真模拟测试</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/wrong" asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardIcon}>❌</Text>
            <Text style={styles.cardTitle}>错题本</Text>
            <Text style={styles.cardDesc}>反复练习错题</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/profile" asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardIcon}>📊</Text>
            <Text style={styles.cardTitle}>学习统计</Text>
            <Text style={styles.cardDesc}>查看学习进度</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {/* 学习统计 */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>今日学习</Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>已答题</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.statValue, { color: '#10b981' }]}>0%</Text>
            <Text style={styles.statLabel}>正确率</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.statValue, { color: '#f59e0b' }]}>0</Text>
            <Text style={styles.statLabel}>错题数</Text>
          </View>
        </View>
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
    backgroundColor: '#3b82f6',
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 16,
  },
  card: {
    width: '48%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: '#6b7280',
  },
  statsCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
})
