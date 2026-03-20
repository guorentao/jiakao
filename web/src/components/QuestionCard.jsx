import { useState } from 'react'

export default function QuestionCard({ question, onAnswer, showResult = false }) {
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)

  const handleSelect = (option) => {
    if (answered) return
    setSelected(option)
  }

  const handleSubmit = () => {
    if (!selected) return
    setAnswered(true)
    const isCorrect = selected === question.answer
    onAnswer?.({ questionId: question.id, selected, isCorrect })
  }

  const getOptionClass = (option) => {
    if (!answered) {
      return selected === option 
        ? 'border-driving-blue bg-blue-50' 
        : 'border-gray-200 hover:border-driving-blue'
    }
    
    if (option === question.answer) {
      return 'border-driving-green bg-green-50'
    }
    if (option === selected && !isCorrect) {
      return 'border-red-500 bg-red-50'
    }
    return 'border-gray-200 opacity-50'
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
      {/* 题目标题 */}
      <div className="flex items-start gap-3">
        <span className="bg-driving-blue text-white px-3 py-1 rounded-full text-sm font-bold">
          {question.type === 'single' ? '单选题' : '多选题'}
        </span>
        <span className="text-gray-500 text-sm mt-1">
          {question.chapter}
        </span>
      </div>

      {/* 题目内容 */}
      <p className="text-lg font-medium text-gray-800 leading-relaxed">
        {question.question}
      </p>

      {/* 选项列表 */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const optionLetter = option.charAt(0)
          return (
            <button
              key={index}
              onClick={() => handleSelect(optionLetter)}
              disabled={answered}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${getOptionClass(optionLetter)}`}
            >
              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full mr-3 text-sm font-bold ${
                answered && optionLetter === question.answer
                  ? 'bg-driving-green text-white'
                  : answered && optionLetter === selected
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {optionLetter}
              </span>
              <span className="text-gray-700">{option.slice(2)}</span>
            </button>
          )
        })}
      </div>

      {/* 提交按钮 / 结果展示 */}
      {!answered ? (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className={`w-full py-4 rounded-xl font-bold text-lg transition ${
            selected
              ? 'bg-driving-blue text-white hover:opacity-90'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          提交答案
        </button>
      ) : (
        <div className={`p-4 rounded-xl ${
          selected === question.answer ? 'bg-green-100' : 'bg-red-100'
        }`}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">
              {selected === question.answer ? '✅' : '❌'}
            </span>
            <span className={`font-bold ${
              selected === question.answer ? 'text-driving-green' : 'text-red-600'
            }`}>
              {selected === question.answer ? '回答正确！' : '回答错误'}
            </span>
          </div>
          <div className="text-gray-700">
            <span className="font-bold">正确答案：{question.answer}</span>
            {question.explanation && (
              <p className="mt-2 text-sm">{question.explanation}</p>
            )}
          </div>
        </div>
      )}

      {/* 下一题按钮 */}
      {answered && (
        <button
          onClick={() => {
            setSelected(null)
            setAnswered(false)
          }}
          className="w-full py-4 bg-driving-blue text-white rounded-xl font-bold text-lg hover:opacity-90"
        >
          下一题
        </button>
      )}
    </div>
  )
}
