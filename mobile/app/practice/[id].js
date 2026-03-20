import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { useState } from 'react'
import { useLocalSearchParams, router } from 'expo-router'

const mockQuestions = [
  {
    id: '1',
    type: 'single',
    chapter: '道路交通安全法律法规',
    question: '驾驶机动车在道路上行驶，应当遵守什么？',
    options: ['A. 交通信号', 'B. 个人意愿', 'C. 天气情况', 'D. 车辆状况'],
    answer: 'A',
    explanation: '根据《道路交通安全法》，驾驶机动车应当遵守交通信号。'
  },
  {
    id: '2',
    type: 'single',
    chapter: '交通信号',
    question: '红灯亮时，车辆应当？',
    options: ['A. 加速通过', 'B. 停在停止线内', 'C. 缓慢通过', 'D. 绕行通过'],
    answer: 'B',
    explanation: '红灯亮时，车辆应当停在停止线内等待。'
  },
  {
    id: '3',
    type: 'single',
    chapter: '安全行车文明驾驶',
    question: '黄色信号灯表示？',
    options: ['A. 可以通行', 'B. 禁止通行', 'C. 警示，准备停止', 'D. 加速通过'],
    answer: 'C',
    explanation: '黄色信号灯表示警示，车辆应当准备停止。'
  }
]

export default function PracticeDetailScreen() {
  const { id } = useLocalSearchParams()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)

  const currentQuestion = mockQuestions[currentIndex]
  const progress = ((currentIndex + 1) / mockQuestions.length) * 100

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
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setShowResult(true)
    }
  }

  const correctCount = answers.filter(a => a.isCorrect).length

  if (showResult) {
    const score = Math.round((correctCount / mockQuestions.length) * 100)
    return (
      <ScrollView style={styles.container}>
        <View style={styles.resultCard}>
          <Text style={styles.resultIcon}>{score >= 90 ? '🎉' : '💪'}</Text>
          <Text style={styles.resultTitle}>练习完成！</Text>
          <Text style={styles.resultScore}>{score}分</Text>
          <View style={styles.resultStats}>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: '#10b981' }]}>{correctCount}</Text>
              <Text style={styles.statLabel}>答对</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: '#ef4444' }]}>{mockQuestions.length - correctCount}</Text>
              <Text style={styles.statLabel}>答错</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{mockQuestions.length}</Text>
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
              <Text style={styles.resultButtonText}>再练一次</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    )
  }

  return (
    <ScrollView style={styles.container}>
      {/* 进度条 */}
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>← 返回</Text>
          </TouchableOpacity>
          <Text style={styles.progressText}>{currentIndex + 1} / {mockQuestions.length}</Text>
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
              {currentIndex === mockQuestions.length - 1 ? '查看结果' : '下一题'}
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
        >
          <Text style={styles.navButtonPrimaryText}>
            {currentIndex === mockQuestions.length - 1 ? '查看结果' : '下一题'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  progressCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  backText: {
    color: '#6b7280',
    fontSize: 16,
  },
  progressText: {
    color: '#374151',
    fontWeight: 'bold',
    fontSize: 16,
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
    color: '#3b82f6',
    marginBottom: 24,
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
