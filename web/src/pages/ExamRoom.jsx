import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// 模拟考试题目数据
const examQuestions = [
  {
    id: 1,
    type: 'judge',
    question: '遇到这种情况可以优先通行。',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=400&fit=crop',
    answer: null,
    userAnswer: null
  },
  {
    id: 2,
    type: 'single',
    question: '机动车在道路上行驶，应当遵守什么？',
    options: ['A. 交通信号', 'B. 个人意愿', 'C. 天气情况', 'D. 车辆状况'],
    answer: 'A',
    userAnswer: null
  },
  {
    id: 3,
    type: 'judge',
    question: '红灯亮时，车辆应当停在停止线内。',
    image: null,
    answer: 'T',
    userAnswer: null
  }
]

export default function ExamRoom() {
  const navigate = useNavigate()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState(Array(100).fill(null))
  const [remainingTime, setRemainingTime] = useState(45 * 60) // 45 分钟

  const currentQuestion = examQuestions[currentQuestionIndex]
  const answeredCount = answers.filter(a => a !== null).length

  // 格式化时间
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // 答题
  const handleAnswer = (answer) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = answer
    setAnswers(newAnswers)
  }

  // 导航到指定题目
  const goToQuestion = (index) => {
    if (index >= 0 && index < 100) {
      setCurrentQuestionIndex(index)
    }
  }

  // 考生信息
  const candidate = {
    name: '张通通',
    gender: '男',
    subject: '科目一理论',
    carType: 'C1',
    reason: '初次申请',
    examRoom: '第 01 考台'
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* 主容器 - 固定宽度模拟真实考试系统 */}
      <div className="max-w-7xl mx-auto bg-white border-2 border-gray-300">
        
        {/* 顶部标题栏 */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white p-3 text-center">
          <h1 className="text-2xl font-bold">机动车驾驶人理论考试系统</h1>
          <p className="text-sm opacity-90">满分 100 分 · 90 分及格 · 45 分钟</p>
        </div>

        {/* 三栏布局 */}
        <div className="grid grid-cols-12 gap-0">
          
          {/* 左侧栏 - 考生信息 (2 列) */}
          <div className="col-span-2 border-r-2 border-gray-300 p-4 space-y-4">
            {/* 考台信息 */}
            <div className="border-2 border-orange-600 rounded-lg p-3 bg-orange-50">
              <h3 className="font-bold text-orange-800 text-sm mb-2">理论考场</h3>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-800">{candidate.examRoom}</div>
              </div>
            </div>

            {/* 考生信息 */}
            <div className="border-2 border-orange-600 rounded-lg p-3 bg-orange-50">
              <h3 className="font-bold text-orange-800 text-sm mb-3">考生信息</h3>
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 bg-blue-200 rounded-full flex items-center justify-center text-5xl">
                  👨
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">考生姓名：</span>
                  <span className="font-bold">{candidate.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">性  别：</span>
                  <span className="font-bold">{candidate.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">考试科目：</span>
                  <span className="font-bold">{candidate.subject}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">考试车型：</span>
                  <span className="font-bold">{candidate.carType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">考试原因：</span>
                  <span className="font-bold">{candidate.reason}</span>
                </div>
              </div>
            </div>

            {/* 剩余时间 */}
            <div className="border-2 border-red-600 rounded-lg p-3 bg-red-50">
              <h3 className="font-bold text-red-800 text-sm mb-2">剩余时间</h3>
              <div className="text-center">
                <div className={`text-2xl font-bold ${remainingTime < 300 ? 'text-red-600 animate-pulse' : 'text-gray-800'}`}>
                  {formatTime(remainingTime)}
                </div>
              </div>
            </div>
          </div>

          {/* 中间栏 - 题目区域 (6 列) */}
          <div className="col-span-6 border-r-2 border-gray-300">
            <div className="p-6 h-full flex flex-col">
              
              {/* 题目信息 */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded font-bold">
                    第 {currentQuestionIndex + 1} 题
                  </span>
                  <span className="text-gray-600">
                    {currentQuestion.type === 'judge' ? '判断题' : '单选题'}
                  </span>
                  <span className="text-gray-600">
                    本题分值：1 分
                  </span>
                </div>
                <div className="text-xl font-bold text-gray-800 mb-4">
                  {currentQuestionIndex + 1}. {currentQuestion.question}
                </div>
              </div>

              {/* 题目图片 */}
              {currentQuestion.image && (
                <div className="mb-6 flex-1 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
                  <img 
                    src={currentQuestion.image} 
                    alt="题目图片"
                    className="max-h-80 w-auto object-contain"
                  />
                </div>
              )}

              {/* 答题区域 */}
              <div className="mt-auto">
                {currentQuestion.type === 'judge' ? (
                  <div className="flex items-center gap-6">
                    <span className="text-lg font-bold">您的答案：</span>
                    <div className="flex gap-4">
                      <button
                        onClick={() => handleAnswer('T')}
                        className={`w-20 h-12 text-lg font-bold border-2 rounded transition ${
                          answers[currentQuestionIndex] === 'T'
                            ? 'bg-green-500 text-white border-green-600'
                            : 'bg-white hover:bg-green-50 border-gray-300'
                        }`}
                      >
                        ✓ 正确
                      </button>
                      <button
                        onClick={() => handleAnswer('F')}
                        className={`w-20 h-12 text-lg font-bold border-2 rounded transition ${
                          answers[currentQuestionIndex] === 'F'
                            ? 'bg-red-500 text-white border-red-600'
                            : 'bg-white hover:bg-red-50 border-gray-300'
                        }`}
                      >
                        ✗ 错误
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold">请选择：</span>
                    </div>
                    {currentQuestion.options?.map((option, index) => {
                      const optionLetter = option.charAt(0)
                      const isSelected = answers[currentQuestionIndex] === optionLetter
                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswer(optionLetter)}
                          className={`w-full p-4 text-left border-2 rounded-lg transition ${
                            isSelected
                              ? 'bg-blue-500 text-white border-blue-600'
                              : 'bg-white hover:bg-blue-50 border-gray-300'
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* 提示信息 */}
              <div className="mt-4 p-3 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
                <h4 className="font-bold text-yellow-800 text-sm mb-1">提示信息</h4>
                <p className="text-yellow-700 text-sm">
                  {answers[currentQuestionIndex] ? '答案已保存' : '请仔细审题，认真作答！'}
                </p>
              </div>
            </div>
          </div>

          {/* 右侧栏 - 答题卡 (4 列) */}
          <div className="col-span-4 p-4 bg-gray-50">
            <div className="border-2 border-orange-600 rounded-lg bg-white">
              <div className="bg-orange-100 p-2 border-b-2 border-orange-300">
                <h3 className="font-bold text-orange-800 text-center">答题信息</h3>
              </div>
              
              <div className="p-3">
                {/* 题目号网格 */}
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 100 }, (_, i) => {
                    const isAnswered = answers[i] !== null
                    const isCurrent = i === currentQuestionIndex
                    return (
                      <button
                        key={i}
                        onClick={() => goToQuestion(i)}
                        className={`aspect-square text-sm font-medium border rounded transition ${
                          isCurrent
                            ? 'bg-blue-600 text-white border-blue-700'
                            : isAnswered
                            ? 'bg-green-400 text-white border-green-500'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'
                        }`}
                      >
                        {i + 1}
                      </button>
                    )
                  })}
                </div>

                {/* 统计信息 */}
                <div className="mt-4 pt-4 border-t-2 border-gray-300">
                  <div className="grid grid-cols-3 gap-2 text-center text-sm">
                    <div>
                      <div className="text-gray-600">已答题</div>
                      <div className="text-lg font-bold text-green-600">{answeredCount}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">未答题</div>
                      <div className="text-lg font-bold text-gray-600">{100 - answeredCount}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">总计</div>
                      <div className="text-lg font-bold text-blue-600">100</div>
                    </div>
                  </div>
                </div>

                {/* 图例 */}
                <div className="mt-3 flex justify-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-blue-600 rounded"></div>
                    <span>当前</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-green-400 rounded"></div>
                    <span>已答</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-white border border-gray-300 rounded"></div>
                    <span>未答</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 导航按钮 */}
            <div className="mt-4 space-y-2">
              <button
                onClick={() => goToQuestion(currentQuestionIndex - 1)}
                disabled={currentQuestionIndex === 0}
                className={`w-full py-3 text-lg font-bold border-2 rounded transition ${
                  currentQuestionIndex === 0
                    ? 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                    : 'bg-white hover:bg-blue-50 border-blue-600 text-blue-600'
                }`}
              >
                ← 上一题
              </button>
              <button
                onClick={() => goToQuestion(currentQuestionIndex + 1)}
                disabled={currentQuestionIndex === 99}
                className={`w-full py-3 text-lg font-bold border-2 rounded transition ${
                  currentQuestionIndex === 99
                    ? 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                    : 'bg-white hover:bg-blue-50 border-blue-600 text-blue-600'
                }`}
              >
                下一题 →
              </button>
              <button
                onClick={() => {
                  if (confirm('确定要交卷吗？')) {
                    alert('交卷成功！')
                    navigate('/')
                  }
                }}
                className="w-full py-3 text-lg font-bold border-2 border-green-600 bg-green-500 text-white rounded hover:bg-green-600 transition"
              >
                交 卷
              </button>
            </div>
          </div>
        </div>

        {/* 底部题目图片信息（如果有） */}
        {currentQuestion.image && (
          <div className="border-t-2 border-gray-300 p-4 bg-gray-50">
            <h3 className="font-bold text-orange-800 text-sm mb-2">考题图片信息</h3>
            <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden">
              <img 
                src={currentQuestion.image} 
                alt="考题图片"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
