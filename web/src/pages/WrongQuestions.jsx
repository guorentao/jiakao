import { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'
import QuestionCard from '../components/QuestionCard'
import axios from 'axios'

// 模拟错题数据
const mockWrongQuestions = [
  {
    id: 's1-002',
    type: 'single',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '机动车经____登记后，方可上道路行驶。',
    options: ['A. 道路运输管理机构', 'B. 公安机关交通管理部门', 'C. 工商部门', 'D. 税务部门'],
    answer: 'B',
    explanation: '机动车应当经公安机关交通管理部门登记后，方可上道路行驶。'
  },
  {
    id: 's1-006',
    type: 'single',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '饮酒后驾驶机动车的，一次记____分。',
    options: ['A. 3', 'B. 6', 'C. 9', 'D. 12'],
    answer: 'D',
    explanation: '饮酒后驾驶机动车一次记 12 分。'
  },
  {
    id: 's4-003',
    type: 'single',
    subject: 4,
    chapter: '恶劣条件下的驾驶',
    question: '雨天对安全行车的主要影响是____。',
    options: ['A. 电器设备易受潮短路', 'B. 路面湿滑，视线受阻', 'C. 发动机易熄火', 'D. 行驶阻力增大'],
    answer: 'B',
    explanation: '雨天路面湿滑，雨水影响视线，是主要安全隐患。'
  }
]

export default function WrongQuestions() {
  const { wrongQuestions, addWrongQuestion } = useStore()
  const [currentIndex, setCurrentIndex] = useState(null)
  const [filter, setFilter] = useState('all') // all, subject1, subject4
  const [wrongTips, setWrongTips] = useState(null)
  const [loadingTips, setLoadingTips] = useState(false)

  // 使用 store 中的错题，如果没有则用模拟数据
  const questions = wrongQuestions.length > 0 ? wrongQuestions : mockWrongQuestions
  
  const filteredQuestions = filter === 'all' 
    ? questions 
    : questions.filter(q => q.subject === parseInt(filter))

  // 获取错题提示
  const fetchWrongTips = async (questionId) => {
    setLoadingTips(true)
    try {
      const response = await axios.get(`/api/questions/wrong-tips/${questionId}`)
      setWrongTips(response.data.data)
    } catch (error) {
      console.error('获取错题提示失败:', error)
    } finally {
      setLoadingTips(false)
    }
  }

  const handleAnswer = (result) => {
    if (!result.isCorrect) {
      addWrongQuestion({
        ...questions[currentIndex],
        wrongAt: new Date().toISOString()
      })
      // 答错时自动获取错题提示
      fetchWrongTips(questions[currentIndex].id)
    }
    setCurrentIndex(null)
  }

  const handleRemove = (index) => {
    // 实际应从 API 删除
    alert('已移除该错题')
  }

  const handleClearAll = () => {
    if (confirm('确定要清空所有错题吗？')) {
      alert('已清空所有错题')
    }
  }

  if (filteredQuestions.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">错题本</h2>
        
        {/* 科目筛选 */}
        <div className="flex gap-2 bg-white p-2 rounded-xl">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-3 rounded-lg font-bold transition ${
              filter === 'all' ? 'bg-driving-blue text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setFilter('subject1')}
            className={`flex-1 py-3 rounded-lg font-bold transition ${
              filter === 'subject1' ? 'bg-driving-blue text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            科目一
          </button>
          <button
            onClick={() => setFilter('subject4')}
            className={`flex-1 py-3 rounded-lg font-bold transition ${
              filter === 'subject4' ? 'bg-driving-blue text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            科目四
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="text-gray-500 text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <div>太棒了！还没有错题</div>
            <div className="text-sm mt-2">继续加油，保持全对！</div>
          </div>
        </div>
      </div>
    )
  }

  // 答题模式
  if (currentIndex !== null) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentIndex(null)}
            className="text-gray-500"
          >
            ← 返回列表
          </button>
          <span className="text-gray-600 font-bold">
            {currentIndex + 1} / {filteredQuestions.length}
          </span>
        </div>
        
        <QuestionCard
          question={filteredQuestions[currentIndex]}
          onAnswer={handleAnswer}
        />

        {/* 错题提示 */}
        {wrongTips && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-amber-800">💡 错题提示</h3>
            
            {/* 知识点分析 */}
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <h4 className="font-bold text-amber-700 mb-2">📚 知识点分析</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">所属章节：</span>
                  <span className="font-medium">{wrongTips.knowledgePoint.chapter}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">难度等级：</span>
                  <span className={`font-medium ${
                    wrongTips.knowledgePoint.difficulty === 'easy' ? 'text-green-600' :
                    wrongTips.knowledgePoint.difficulty === 'medium' ? 'text-amber-600' : 'text-red-600'
                  }`}>
                    {wrongTips.knowledgePoint.difficulty === 'easy' ? '简单' :
                     wrongTips.knowledgePoint.difficulty === 'medium' ? '中等' : '困难'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">相关标签：</span>
                  <div className="flex gap-1">
                    {wrongTips.knowledgePoint.tags.map((tag, i) => (
                      <span key={i} className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 常见错误 */}
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <h4 className="font-bold text-amber-700 mb-2">⚠️ 常见错误</h4>
              <div className="grid grid-cols-2 gap-2">
                {wrongTips.knowledgePoint.commonMistakes.map((mistake, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-red-500">•</span>
                    {mistake}
                  </div>
                ))}
              </div>
            </div>

            {/* 相似题目推荐 */}
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <h4 className="font-bold text-amber-700 mb-2">🎯 相似题目推荐</h4>
              <div className="space-y-2">
                {wrongTips.similarQuestions.map((q, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-lg text-sm">
                    <div className="font-medium text-gray-800 mb-1">{q.question}</div>
                    <div className="text-gray-500 text-xs">答案：{q.answer}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 学习建议 */}
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <h4 className="font-bold text-amber-700 mb-2">📖 学习建议</h4>
              <ul className="space-y-1">
                {wrongTips.tips.map((tip, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500">✓</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {loadingTips && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
            <div className="text-blue-600 font-bold">🔄 正在分析错题...</div>
          </div>
        )}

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
            onClick={() => setCurrentIndex(Math.min(filteredQuestions.length - 1, currentIndex + 1))}
            disabled={currentIndex === filteredQuestions.length - 1}
            className={`flex-1 py-4 rounded-xl font-bold ${
              currentIndex === filteredQuestions.length - 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-driving-blue text-white hover:opacity-90'
            }`}
          >
            下一题
          </button>
        </div>
      </div>
    )
  }

  // 列表模式
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">错题本</h2>

      {/* 统计卡片 */}
      <div className="bg-driving-yellow text-white p-6 rounded-xl shadow-md">
        <div className="text-4xl font-bold">{filteredQuestions.length}</div>
        <div className="opacity-90">当前错题数量</div>
      </div>

      {/* 科目筛选 */}
      <div className="flex gap-2 bg-white p-2 rounded-xl">
        <button
          onClick={() => setFilter('all')}
          className={`flex-1 py-3 rounded-lg font-bold transition ${
            filter === 'all' ? 'bg-driving-blue text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          全部
        </button>
        <button
          onClick={() => setFilter('subject1')}
          className={`flex-1 py-3 rounded-lg font-bold transition ${
            filter === 'subject1' ? 'bg-driving-blue text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          科目一
        </button>
        <button
          onClick={() => setFilter('subject4')}
          className={`flex-1 py-3 rounded-lg font-bold transition ${
            filter === 'subject4' ? 'bg-driving-blue text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          科目四
        </button>
      </div>

      {/* 操作按钮 */}
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => setCurrentIndex(0)}
          className="bg-driving-blue text-white py-3 rounded-xl font-bold"
        >
          全部重做
        </button>
        <button 
          onClick={handleClearAll}
          className="bg-gray-200 text-gray-700 py-3 rounded-xl font-bold"
        >
          清空错题
        </button>
      </div>

      {/* 错题列表 */}
      <div className="space-y-3">
        {filteredQuestions.map((question, index) => (
          <div
            key={question.id || index}
            className="bg-white p-4 rounded-xl shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">
                    错题
                  </span>
                  <span className="text-gray-500 text-xs">
                    {question.chapter}
                  </span>
                </div>
                <p className="text-gray-800 font-medium line-clamp-2">
                  {question.question}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentIndex(index)}
                  className="text-driving-blue text-sm font-bold"
                >
                  重做
                </button>
                <button
                  onClick={() => handleRemove(index)}
                  className="text-gray-400 text-sm hover:text-red-500"
                >
                  移除
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
