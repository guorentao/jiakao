import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="space-y-8">
      {/* 轮播图区域 */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              万通驾考
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-blue-100">
              专业驾照考试培训平台
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-lg">1070 道最新真题</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-lg">科目一科目四全覆盖</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-lg">智能 AI 精准训练</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-lg">视频教学 + 考前押题</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Link to="/practice" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition">
                开始练习
              </Link>
              <Link to="/vip" className="bg-blue-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-400 transition border-2 border-white">
                开通 VIP
              </Link>
            </div>
          </div>
          <div className="hidden md:flex justify-center items-center">
            <div className="text-9xl">🚗</div>
          </div>
        </div>
      </div>

      {/* 核心功能 - 三列布局 */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-2">核心功能</h2>
        <p className="text-gray-500 text-center mb-8">全方位学习服务，助您轻松拿驾照</p>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/practice" className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100 group">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
              <span className="text-3xl">📚</span>
            </div>
            <h3 className="text-xl font-bold mb-3">完整题库</h3>
            <p className="text-gray-600 mb-4">1070 道最新真题，覆盖科目一、科目四全部考点，持续更新</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                章节分类练习
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                顺序/随机练习
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                详细答案解析
              </li>
            </ul>
          </Link>

          <Link to="/exam" className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100 group">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="text-xl font-bold mb-3">全真模拟</h3>
            <p className="text-gray-600 mb-4">还原真实考试环境，智能评分系统，提前适应考试节奏</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                45 分钟倒计时
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                90 分及格判定
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                即时成绩报告
              </li>
            </ul>
          </Link>

          <Link to="/wrong" className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100 group">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 transition">
              <span className="text-3xl">❌</span>
            </div>
            <h3 className="text-xl font-bold mb-3">智能错题</h3>
            <p className="text-gray-600 mb-4">自动收录错题，智能推荐相似题目，针对性强化训练</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                自动收集错题
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                错题重做功能
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                薄弱点分析
              </li>
            </ul>
          </Link>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl shadow-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">今日学习</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-400 mb-2">0</div>
            <div className="text-gray-400">已答题</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-400 mb-2">0%</div>
            <div className="text-gray-400">正确率</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-amber-400 mb-2">0</div>
            <div className="text-gray-400">错题数</div>
          </div>
        </div>
      </div>

      {/* VIP 推广横幅 */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white">
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-2">🎯 VIP 会员专享服务</h3>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                <span>1070 道完整题库</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                <span>VIP 专属解析</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                <span>科目二三视频课程</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-300">✓</span>
                <span>考前押题密卷</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">¥199 起</div>
            <div className="text-blue-200 text-sm mb-4">终身会员</div>
            <Link to="/vip" className="block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition">
              立即开通
            </Link>
          </div>
        </div>
      </div>

      {/* 优势展示 */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-2">为什么选择万通？</h2>
        <p className="text-gray-500 text-center mb-8">专业团队打造，学员通过率高达 95%</p>
        
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: '📖', title: '题库全面', desc: '1070 道最新真题' },
            { icon: '🎯', title: '通过率高', desc: '学员通过率 95%' },
            { icon: '📱', title: '多端同步', desc: '随时随地学习' },
            { icon: '💬', title: '专属客服', desc: '1 对 1 在线答疑' }
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
