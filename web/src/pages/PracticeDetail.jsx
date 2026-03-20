import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import QuestionCard from '../components/QuestionCard'

// 模拟题库数据（后续会从 API 获取）
const mockQuestions = [
  {
    id: '1',
    type: 'single',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '驾驶机动车在道路上行驶，应当遵守什么？',
    options: ['A. 交通信号', 'B. 个人意愿', 'C. 天气情况', 'D. 车辆状况'],
    answer: 'A',
    explanation: '根据《道路交通安全法》，驾驶机动车应当遵守交通信号。'
  },
  {
    id: '2',
    type: 'single',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '红灯亮时，车辆应当？',
    options: ['A. 加速通过', 'B. 停在停止线内', 'C. 缓慢通过', 'D. 绕行通过'],
    answer: 'B',
    explanation: '红灯亮时，车辆应当停在停止线内等待。'
  },
  {
    id: '3',
    type: 'single',
    subject: 1,
    chapter: '交通信号',
    question: '黄色信号灯表示？',
    options: ['A. 可以通行', 'B. 禁止通行', 'C. 警示，准备停止', 'D. 加速通过'],
    answer: 'C',
    explanation: '黄色信号灯表示警示，车辆应当准备停止。'
  },
  {
    id: '4',
    type: 'single',
    subject: 1,
    chapter: '安全行车文明驾驶',
    question: '驾驶机动车时，接打电话会？',
    options: ['A. 提高注意力', 'B. 分散注意力，影响安全', 'C. 没有影响', 'D. 帮助放松'],
    answer: 'B',
    explanation: '接打电话会分散驾驶员注意力，严重影响行车安全。'
  },
  {
    id: '5',
    type: 'single',
    subject: 1,
    chapter: '机动车驾驶操作相关',
    question: '起步前，驾驶员应当？',
    options: ['A. 直接起步', 'B. 观察周围交通情况', 'C. 鸣喇叭', 'D. 加速起步'],
    answer: 'B',
    explanation: '起步前应当观察周围交通情况，确认安全后方可起步。'
  }
]

export default function PracticeDetail() {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)

  const currentQuestion = mockQuestions[currentIndex]
  const progress = ((currentIndex + 1) / mockQuestions.length) * 100

  const handleAnswer = (result) => {
    const newAnswers = [...answers]
    newAnswers[currentIndex] = result
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setShowResult(true)
    }
  }

  const correctCount = answers.filter(a => a?.isCorrect).length
  const score = Math.round((correctCount / mockQuestions.length) * 100)

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-md p-8 text-center">
          <div className="text-6xl mb-4">
            {score >= 90 ? '🎉' : score >= 60 ? '👍' : '💪'}
          </div>
          <h2 className="text-2xl font-bold mb-2">练习完成！</h2>
          <div className="text-5xl font-bold text-driving-blue mb-4">
            {score}分
          </div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <div className="text-2xl font-bold text-driving-green">{correctCount}</div>
              <div className="text-gray-500 text-sm">答对</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-500">{mockQuestions.length - correctCount}</div>
              <div className="text-gray-500 text-sm">答错</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-driving-yellow">{mockQuestions.length}</div>
              <div className="text-gray-500 text-sm">总计</div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/practice')}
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
              再练一次
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* 进度条 */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex justify-between items-center mb-2">
          <button onClick={() => navigate('/practice')} className="text-gray-500">
            ← 返回
          </button>
          <span className="text-gray-600 font-bold">
            {currentIndex + 1} / {mockQuestions.length}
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
          className="flex-1 py-4 bg-driving-blue text-white rounded-xl font-bold"
        >
          {currentIndex === mockQuestions.length - 1 ? '查看结果' : '下一题'}
        </button>
      </div>
    </div>
  )
}
