import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native'
import { useState } from 'react'
import { router } from 'expo-router'

const examQuestions = [
  {
    id: 'e1',
    type: 'single',
    chapter: '道路交通安全法律法规',
    question: '机动车驾驶证的有效期为几年？',
    options: ['A. 3 年', 'B. 5 年', 'C. 6 年', 'D. 10 年'],
    answer: 'C',
    explanation: '机动车驾驶证的有效期为 6 年。'
  },
  {
    id: 'e2',
    type: 'single',
    chapter: '交通信号',
    question: '道路交通标线分为指示标线、警告标线和？',
    options: ['A. 禁止标线', 'B. 引导标线', 'C. 辅助标线', 'D. 临时标线'],
    answer: 'A',
    explanation: '道路交通标线分为指示标线、警告标线和禁止标线。'
  },
  {
    id: 'e3',
    type: 'single',
    chapter: '安全行车文明驾驶',
    question: '雨天行车，遇撑雨伞和穿雨衣的行人在公路上行走时，应当？',
    options: ['A. 加速绕行', 'B. 持续鸣喇叭示意', 'C. 提前鸣喇叭，并适当降低车速', 'D. 以正常速度行驶'],
    answer: 'C',
    explanation: '雨天行人视线和听力受影响，应当提前鸣喇叭并减速。'
  },
  {
    id: 'e4',
    type: 'single',
    chapter: '机动车驾驶操作相关',
    question: '发动机着火后，首先应？',
    options: ['A. 迅速关闭发动机', 'B. 用水灭火', 'C. 用灭火器灭火', 'D. 站在下风处灭火'],
    answer: 'A',
    explanation: '发动机着火应首先关闭发动机，切断电源。'
  },
  {
    id: 'e5',
    type: 'single',
    chapter: '道路交通安全法律法规',
    question: '饮酒后驾驶机动车的，一次记几分？',
    options: ['A. 3 分', 'B. 6 分', 'C. 9 分', 'D. 12 分'],
    answer: 'D',
    explanation: '饮酒后驾驶机动车一次记 12 分。'
  }
]

export default function ExamDetailScreen() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)

  const currentQuestion = examQuestions[currentIndex]
  const progress = ((currentIndex + 1) / examQuestions.length) * 100
  const remainingTime = 45 * 60 - (answers.length * 30)

  const handleSelect = (option) => {
    if (answered) return
    setSelected(option)
  }

  const handleSubmit = () => {
    if (!selected) return
    const isCorrect = selected === currentQuestion.answer
    setAnswered(true)
    setAnswers([...answers, { questionId: currentQuestion.id, isCorrect }])
  }

  const handleNext = () => {
    if (currentIndex < examQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setShowResult(true)
    }
  }

  const handleExit = () => {
    Alert.alert(
      '确认交卷',
      `已答 ${answers.filter(a => a).length} / ${examQuestions.length} 题`,
      [
        { text: '继续答题', style: 'cancel' },
        { text: '确认交卷', onPress: () => setShowResult(true) }
      ]
    )
  }

  const correctCount = answers.filter(a => a.isCorrect).length
  const score = Math.round((correctCount / examQuestions.length) * 100)
  const passed = score >= 90

  if (showResult) {
    return (
      <ScrollView style={styles.container}>
        <View style={[styles.resultCard, { borderColor: passed ? '#10b981' : '#ef4444', borderWidth: 4 }]}>
          <Text style={styles.resultIcon}>{passed ? '🎉' : '💪'}</Text>
          <Text style={styles.resultTitle}>{passed ? '考试通过！' : '未通过'}</Text>
          <Text style={[styles.resultScore, { color: passed ? '#10b981' : '#ef4444' }]}>{score}分</Text>
          <Text style={styles.resultDesc}>
            {passed ? '恭喜你，继续保持！' : '加油，再多练习几次！'}
          </Text>
          <View style={styles.resultStats}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: '#10b981' }]}>{correctCount}</Text>
              <Text style={styles.statLabel}>答对</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: '#ef4444' }]}>{examQuestions.length - correctCount}</Text>
              <Text style={styles.statLabel}>答错</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{examQuestions.length}</Text>
              <Text style={styles.statLabel}>总计</Text>
            </View>
          </View>
          <View style={styles.resultActions}>
            <TouchableOpacity 
              style={styles.resultButtonSecondary}
              onPress={() => router.back()}
            >
              <Text style={styles.resultButtonTextSecondary}>返回</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.resultButton}
              onPress={() => {
                setCurrentIndex(0)
                setSelected(null)
                setAnswered(false)
                setAnswers([])
                setShowResult(false)
              }}
            >
              <Text style={styles.resultButtonText}>再考一次</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    )
  }

  return (
    <ScrollView style={styles.container}>
      {/* 考试信息栏 */}
      <View style={styles.infoCard}>
        <View style={styles.infoHeader}>
          <TouchableOpacity onPress={handleExit}>
            <Text style={styles.exitText}>交卷</Text>
          </TouchableOpacity>
          <Text style={styles.timeText}>
            剩余：{Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}
          </Text>
          <Text style={styles.progressText}>
            第 {currentIndex + 1} / {examQuestions.length} 题
          </Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>

      {/* 题目卡片 */}
      <View style={styles.questionCard}>
        <View style={styles.questionHeader}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>单选题</Text>
          </View>
          <Text style={styles.chapterText}>{currentQuestion.chapter}</Text>
        </View>

        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {/* 选项 */}
        <View style={styles.options}>
          {currentQuestion.options.map((option, index) => {
            const optionLetter = option.charAt(0)
            const isSelected = selected === optionLetter
            const isCorrect = optionLetter === currentQuestion.answer
            const showResult = answered

            let optionStyle = styles.option
            if (showResult) {
              if (isCorrect) optionStyle = [optionStyle, styles.optionCorrect]
              else if (isSelected) optionStyle = [optionStyle, styles.optionWrong]
              else optionStyle = [optionStyle, styles.optionDisabled]
            } else if (isSelected) {
              optionStyle = [optionStyle, styles.optionSelected]
            }

            return (
              <TouchableOpacity
                key={index}
                style={optionStyle}
                onPress={() => handleSelect(optionLetter)}
                disabled={answered}
              >
                <View style={[
                  styles.optionLetter,
                  showResult && isCorrect && styles.optionLetterCorrect,
                  showResult && isSelected && !isCorrect && styles.optionLetterWrong,
                  isSelected && !showResult && styles.optionLetterSelected
                ]}>
                  <Text style={styles.optionLetterText}>{optionLetter}</Text>
                </View>
                <Text style={styles.optionText}>{option.slice(2)}</Text>
              </TouchableOpacity>
            )
          })}
        </View>

        {/* 结果或提交按钮 */}
        {!answered ? (
          <TouchableOpacity
            style={[styles.submitButton, !selected && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={!selected}
          >
            <Text style={styles.submitButtonText}>提交答案</Text>
          </TouchableOpacity>
        ) : (
          <View style={[
            styles.resultBox,
            selected === currentQuestion.answer ? styles.resultBoxCorrect : styles.resultBoxWrong
          ]}>
            <Text style={styles.resultIconSmall}>
              {selected === currentQuestion.answer ? '✅' : '❌'}
            </Text>
            <Text style={[
              styles.resultTitleSmall,
              selected === currentQuestion.answer ? styles.resultTitleCorrect : styles.resultTitleWrong
            ]}>
              {selected === currentQuestion.answer ? '回答正确！' : '回答错误'}
            </Text>
            <Text style={styles.resultText}>正确答案：{currentQuestion.answer}</Text>
            <Text style={styles.explanation}>{currentQuestion.explanation}</Text>
          </View>
        )}

        {answered && (
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentIndex === examQuestions.length - 1 ? '提交试卷' : '下一题'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 导航按钮 */}
      <View style={styles.navButtons}>
        <TouchableOpacity
          style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
          onPress={() => {
            setCurrentIndex(Math.max(0, currentIndex - 1))
            setSelected(null)
            setAnswered(false)
          }}
          disabled={currentIndex === 0}
        >
          <Text style={[styles.navButtonText, currentIndex === 0 && styles.navButtonTextDisabled]}>上一题</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButtonPrimary}
          onPress={handleNext}
          disabled={!answers[currentIndex]}
        >
          <Text style={[styles.navButtonPrimaryText, !answers[currentIndex] && styles.navButtonPrimaryTextDisabled]}>
            {currentIndex === examQuestions.length - 1 ? '提交试卷' : '下一题'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 题目导航 */}
      <View style={styles.navigationCard}>
        <Text style={styles.navigationTitle}>题目导航</Text>
        <View style={styles.navigationGrid}>
          {examQuestions.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.navItem,
                index === currentIndex && styles.navItemActive,
                answers[index] && !answers[index].isCorrect && styles.navItemWrong,
                answers[index] && answers[index].isCorrect && styles.navItemCorrect
              ]}
              onPress={() => {
                setCurrentIndex(index)
                setSelected(null)
                setAnswered(false)
              }}
            >
              <Text style={[
                styles.navItemText,
                index === currentIndex && styles.navItemTextActive
              ]}>
                {index + 1}
              </Text>
            </TouchableOpacity>
          ))}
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
  infoCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  exitText: {
    color: '#6b7280',
    fontSize: 16,
  },
  timeText: {
    color: '#374151',
    fontSize: 14,
  },
  progressText: {
    color: '#3b82f6',
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
  },
  questionCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  typeBadge: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chapterText: {
    color: '#6b7280',
    fontSize: 12,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 16,
    lineHeight: 24,
  },
  options: {
    gap: 12,
    marginBottom: 16,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
  },
  optionSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  optionCorrect: {
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
  },
  optionWrong: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  optionDisabled: {
    opacity: 0.5,
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionLetterSelected: {
    backgroundColor: '#3b82f6',
  },
  optionLetterCorrect: {
    backgroundColor: '#10b981',
  },
  optionLetterWrong: {
    backgroundColor: '#ef4444',
  },
  optionLetterText: {
    color: '#6b7280',
    fontWeight: 'bold',
    fontSize: 14,
  },
  optionText: {
    flex: 1,
    color: '#374151',
    fontSize: 15,
  },
  submitButton: {
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#e5e7eb',
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultBox: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  resultBoxCorrect: {
    backgroundColor: '#ecfdf5',
  },
  resultBoxWrong: {
    backgroundColor: '#fef2f2',
  },
  resultIconSmall: {
    fontSize: 24,
    marginBottom: 8,
  },
  resultTitleSmall: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultTitleCorrect: {
    color: '#10b981',
  },
  resultTitleWrong: {
    color: '#ef4444',
  },
  resultText: {
    color: '#374151',
    fontSize: 14,
    marginBottom: 8,
  },
  explanation: {
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  navButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#e5e7eb',
  },
  navButtonText: {
    color: '#374151',
    fontWeight: 'bold',
    fontSize: 16,
  },
  navButtonTextDisabled: {
    color: '#9ca3af',
  },
  navButtonPrimary: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  navButtonPrimaryText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  navButtonPrimaryTextDisabled: {
    color: 'rgba(255,255,255,0.5)',
  },
  navigationCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  navigationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  navigationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  navItem: {
    width: '18%',
    aspectRatio: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navItemActive: {
    backgroundColor: '#3b82f6',
  },
  navItemCorrect: {
    backgroundColor: '#10b981',
  },
  navItemWrong: {
    backgroundColor: '#ef4444',
  },
  navItemText: {
    color: '#374151',
    fontWeight: 'bold',
    fontSize: 14,
  },
  navItemTextActive: {
    color: 'white',
  },
  resultCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
  },
  resultIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  resultScore: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultDesc: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
  },
  resultStats: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginBottom: 32,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  resultButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  resultButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultButtonSecondary: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  resultButtonTextSecondary: {
    color: '#374151',
    fontWeight: 'bold',
    fontSize: 16,
  },
})
