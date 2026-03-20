import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QuestionCard from '../components/QuestionCard'

// 模拟考试题库（50 题简化为 10 题演示）
const examQuestions = [
  {
    id: 'e1',
    type: 'single',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '机动车驾驶证的有效期为几年？',
    options: ['A. 3 年', 'B. 5 年', 'C. 6 年', 'D. 10 年'],
    answer: 'C',
    explanation: '机动车驾驶证的有效期为 6 年。'
  },
  {
    id: 'e2',
    type: 'single',
    subject: 1,
    chapter: '交通信号',
    question: '道路交通标线分为指示标线、警告标线和？',
    options: ['A. 禁止标线', 'B. 引导标线', 'C. 辅助标线', 'D. 临时标线'],
    answer: 'A',
    explanation: '道路交通标线分为指示标线、警告标线和禁止标线。'
  },
  {
    id: 'e3',
    type: 'single',
    subject: 1,
    chapter: '安全行车文明驾驶',
    question: '雨天行车，遇撑雨伞和穿雨衣的行人在公路上行走时，应当？',
    options: ['A. 加速绕行', 'B. 持续鸣喇叭示意', 'C. 提前鸣喇叭，并适当降低车速', 'D. 以正常速度行驶'],
    answer: 'C',
    explanation: '雨天行人视线和听力受影响，应当提前鸣喇叭并减速。'
  },
  {
    id: 'e4',
    type: 'single',
    subject: 1,
    chapter: '机动车驾驶操作相关',
    question: '发动机着火后，首先应？',
    options: ['A. 迅速关闭发动机', 'B. 用水灭火', 'C. 用灭火器灭火', 'D. 站在下风处灭火'],
    answer: 'A',
    explanation: '发动机着火应首先关闭发动机，切断电源。'
  },
  {
    id: 'e5',
    type: 'single',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '饮酒后驾驶机动车的，一次记几分？',
    options: ['A. 3 分', 'B. 6 分', 'C. 9 分', 'D. 12 分'],
    answer: 'D',
    explanation: '饮酒后驾驶机动车一次记 12 分。'
  }
]

export default function ExamDetail() {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)
  const [confirmExit, setConfirmExit] = useState(false)

  const currentQuestion = examQuestions[currentIndex]
  const progress = ((currentIndex + 1) / examQuestions.length) * 100
  const remainingTime = 45 * 60 - (answers.length * 30) // 简化计时

  const handleAnswer = (result) => {
    const newAnswers = [...answers]
    newAnswers[currentIndex] = result
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentIndex < examQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setShowResult(true)
    }
  }

  const correctCount = answers.filter(a => a?.isCorrect).length
  const score = Math.round((correctCount / examQuestions.length) * 100)
  const passed = score >= 90

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className={`bg-white rounded-2xl shadow-md p-8 text-center ${
          passed ? 'border-4 border-driving-green' : 'border-4 border-red-500'
        }`}>
          <div className="text-6xl mb-4">
            {passed ? '🎉' : '💪'}
          </div>
          <h2 className="text-2xl font-bold mb-2">
            {passed ? '考试通过！' : '未通过'}
          </h2>
          <div className={`text-5xl font-bold mb-4 ${
            passed ? 'text-driving-green' : 'text-red-500'
          }`}>
            {score}分
          </div>
          <p className="text-gray-600 mb-6">
            {passed ? '恭喜你，继续保持！' : '加油，再多练习几次！'}
          </p>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <div className="text-2xl font-bold text-driving-green">{correctCount}</div>
              <div className="text-gray-500 text-sm">答对</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-500">{examQuestions.length - correctCount}</div>
              <div className="text-gray-500 text-sm">答错</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-driving-blue">{examQuestions.length}</div>
              <div className="text-gray-500 text-sm">总计</div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/exam')}
              className="flex-1 py-3 bg-gray-200 rounded-xl font-bold"
            >
              返回
            </button>
            <button
              onClick={() => {
                setCurrentIndex(0)
                setAnswers([])
                setShowResult(false)
              }}
              className="flex-1 py-3 bg-driving-blue text-white rounded-xl font-bold"
            >
              再考一次
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* 考试信息栏 */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-4">
            <button onClick={() => setConfirmExit(true)} className="text-gray-500">
              交卷
            </button>
            <span className="text-gray-600">
              剩余时间：{Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <span className="text-driving-blue font-bold">
            第 {currentIndex + 1} / {examQuestions.length} 题
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-driving-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 题目卡片 */}
      <QuestionCard 
        question={currentQuestion} 
        onAnswer={handleAnswer}
        showResult
      />

      {/* 导航按钮 */}
      <div className="flex gap-3">
        <button
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          className={`flex-1 py-4 rounded-xl font-bold ${
            currentIndex === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          上一题
        </button>
        <button
          onClick={handleNext}
          disabled={!answers[currentIndex]}
          className={`flex-1 py-4 rounded-xl font-bold ${
            answers[currentIndex]
              ? 'bg-driving-blue text-white hover:opacity-90'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {currentIndex === examQuestions.length - 1 ? '提交试卷' : '下一题'}
        </button>
      </div>

      {/* 题目导航 */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="font-bold mb-3">题目导航</h3>
        <div className="grid grid-cols-10 gap-2">
          {examQuestions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`aspect-square rounded-lg font-bold text-sm ${
                index === currentIndex
                  ? 'bg-driving-blue text-white'
                  : answers[index]
                  ? 'bg-driving-green text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* 确认交卷弹窗 */}
      {confirmExit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold mb-4">确认交卷？</h3>
            <p className="text-gray-600 mb-6">
              已答 {answers.filter(a => a).length} / {examQuestions.length} 题
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmExit(false)}
                className="flex-1 py-3 bg-gray-200 rounded-xl font-bold"
              >
                继续答题
              </button>
              <button
                onClick={() => setShowResult(true)}
                className="flex-1 py-3 bg-driving-blue text-white rounded-xl font-bold"
              >
                确认交卷
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
