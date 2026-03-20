import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Practice() {
  const [selectedSubject, setSelectedSubject] = useState(1)

  const chapters = [
    { id: 1, name: '道路交通安全法律法规', count: 320, icon: '⚖️' },
    { id: 2, name: '交通信号', count: 180, icon: '🚦' },
    { id: 3, name: '安全行车文明驾驶', count: 200, icon: '🛡️' },
    { id: 4, name: '机动车驾驶操作相关', count: 150, icon: '🚗' },
    { id: 5, name: '地方题库', count: 150, icon: '📍' },
  ]

  const hotQuestions = [
    { id: 1, title: '驾驶机动车在道路上行驶，应当遵守什么？', count: 12580 },
    { id: 2, title: '红灯亮时，车辆应当？', count: 10230 },
    { id: 3, title: '饮酒后驾驶机动车的，一次记几分？', count: 9856 },
    { id: 4, title: '黄色信号灯表示？', count: 8745 },
  ]

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3">📚 在线题库</h1>
            <p className="text-xl text-blue-100">全国公安交通管理部门统一题库 · 2026 最新版</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">2424</div>
            <div className="text-blue-200">总题数</div>
            <div className="text-blue-200 text-sm mt-1">科目一 1296 题 | 科目四 1128 题</div>
          </div>
        </div>
      </div>

      {/* 科目切换 + 统计 */}
      <div className="grid md:grid-cols-4 gap-6">
        {/* 科目选择 */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-bold mb-4">选择科目</h2>
            <div className="flex gap-4">
              <button
                onClick={() => setSelectedSubject(1)}
                className={`flex-1 py-6 rounded-xl font-bold text-xl transition border-2 ${
                  selectedSubject === 1
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-3xl mb-2">🚗</div>
                <div>科目一</div>
                <div className="text-sm opacity-80 mt-1">570 道题</div>
              </button>
              <button
                onClick={() => setSelectedSubject(4)}
                className={`flex-1 py-6 rounded-xl font-bold text-xl transition border-2 ${
                  selectedSubject === 4
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-3xl mb-2">📝</div>
                <div>科目四</div>
                <div className="text-sm opacity-80 mt-1">500 道题</div>
              </button>
            </div>
          </div>
        </div>

        {/* 学习统计 */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-bold mb-4">我的进度</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">已学习</span>
                <span className="font-bold text-blue-600">0 / 1070</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-0 transition-all"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">0</div>
                <div className="text-xs text-gray-500">已答题</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-500">0</div>
                <div className="text-xs text-gray-500">错题数</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 章节列表 - 真实考试网页布局 */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">章节练习</h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                全部练习
              </button>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200">
                只看未学
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map(chapter => (
              <Link
                key={chapter.id}
                to={`/practice/${chapter.id}`}
                className="group p-6 rounded-xl border-2 border-gray-100 hover:border-blue-500 hover:shadow-lg transition bg-gradient-to-br from-gray-50 to-white"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{chapter.icon}</div>
                  <div className="text-sm text-gray-500">{chapter.count}题</div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition">
                  {chapter.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">点击开始练习</span>
                  <span className="text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                    进入 →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 练习模式 */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">练习模式</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <Link
            to="/practice"
            className="p-6 rounded-xl border-2 border-blue-100 bg-blue-50 hover:bg-blue-100 transition text-center group"
          >
            <div className="text-4xl mb-3">📖</div>
            <h3 className="font-bold text-lg mb-2">顺序练习</h3>
            <p className="text-sm text-gray-600">按题号顺序逐题练习</p>
          </Link>
          <Link
            to="/practice"
            className="p-6 rounded-xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition text-center group"
          >
            <div className="text-4xl mb-3">🎲</div>
            <h3 className="font-bold text-lg mb-2">随机练习</h3>
            <p className="text-sm text-gray-600">随机抽取题目练习</p>
          </Link>
          <Link
            to="/wrong"
            className="p-6 rounded-xl border-2 border-gray-100 hover:border-amber-500 hover:bg-amber-50 transition text-center group"
          >
            <div className="text-4xl mb-3">❌</div>
            <h3 className="font-bold text-lg mb-2">错题重做</h3>
            <p className="text-sm text-gray-600">专攻错题薄弱点</p>
          </Link>
          <Link
            to="/practice"
            className="p-6 rounded-xl border-2 border-gray-100 hover:border-purple-500 hover:bg-purple-50 transition text-center group"
          >
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="font-bold text-lg mb-2">我的收藏</h3>
            <p className="text-sm text-gray-600">收藏的重点题目</p>
          </Link>
        </div>
      </div>

      {/* 热门题目 */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">🔥 热门题目</h2>
          <Link to="/practice" className="text-blue-600 font-semibold hover:underline">
            查看全部 →
          </Link>
        </div>
        <div className="space-y-3">
          {hotQuestions.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 rounded-lg border border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition cursor-pointer"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                index === 0 ? 'bg-red-500' :
                index === 1 ? 'bg-orange-500' :
                index === 2 ? 'bg-amber-500' : 'bg-gray-400'
              }`}>
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-500 mt-1">{item.count} 人练习</p>
              </div>
              <span className="text-blue-600 font-semibold">练习 →</span>
            </div>
          ))}
        </div>
      </div>

      {/* 分享功能 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">📤 分享给好友</h3>
            <p className="text-gray-600">邀请好友一起学习，组队刷题更高效</p>
          </div>
          <div className="flex gap-3">
            <button className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
              <span className="text-xl">💬</span>
              <div className="text-xs mt-1">微信</div>
            </button>
            <button className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
              <span className="text-xl">🐧</span>
              <div className="text-xs mt-1">QQ</div>
            </button>
            <button className="p-3 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition">
              <span className="text-xl">🔗</span>
              <div className="text-xs mt-1">复制链接</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
