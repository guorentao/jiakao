import { useState } from 'react'

export default function Exam() {
  const [examType, setExamType] = useState('subject1')

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">模拟考试</h2>

      {/* 考试类型 */}
      <div className="flex gap-2 bg-white p-2 rounded-xl">
        <button
          onClick={() => setExamType('subject1')}
          className={`flex-1 py-3 rounded-lg font-bold transition ${
            examType === 'subject1' 
              ? 'bg-driving-blue text-white' 
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          科目一
        </button>
        <button
          onClick={() => setExamType('subject4')}
          className={`flex-1 py-3 rounded-lg font-bold transition ${
            examType === 'subject4' 
              ? 'bg-driving-blue text-white' 
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          科目四
        </button>
      </div>

      {/* 考试说明 */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="font-bold text-lg mb-4">考试规则</h3>
        <ul className="space-y-2 text-gray-600">
          <li>✅ 科目一：100 道题，90 分及格，45 分钟</li>
          <li>✅ 科目四：50 道题，90 分及格，45 分钟</li>
          <li>✅ 判断题 40 道，单选题 60 道</li>
          <li>✅ 答完自动交卷，显示成绩</li>
        </ul>
      </div>

      {/* 开始考试按钮 */}
      <div className="space-y-3">
        <a 
          href="/exam/room"
          className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:from-blue-700 hover:to-blue-800 transition text-center"
        >
          🖥️ 模拟考试（考场模式）
        </a>
        <a 
          href="/exam/detail"
          className="block w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold text-lg hover:bg-gray-300 transition text-center"
        >
          📱 练习模式（手机版）
        </a>
      </div>

      {/* 历史记录 */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="font-bold mb-3">考试记录</h3>
        <div className="text-gray-500 text-center py-4">
          暂无考试记录
        </div>
      </div>
    </div>
  )
}
