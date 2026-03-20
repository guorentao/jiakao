import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'

export default function Profile() {
  const navigate = useNavigate()
  const user = useStore(state => state.user)
  const logout = useStore(state => state.logout)

  const handleLogout = () => {
    logout()
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">个人中心</h2>

      {/* 用户信息 */}
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
        <div className="w-16 h-16 bg-driving-blue rounded-full flex items-center justify-center text-white text-2xl">
          👤
        </div>
        <div className="flex-1">
          <div className="font-bold text-lg">{user ? user.nickname : '未登录'}</div>
          <div className="text-gray-500">{user ? user.phone : '登录后可同步学习进度'}</div>
        </div>
        {user ? (
          <button
            onClick={handleLogout}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg"
          >
            退出
          </button>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="bg-driving-blue text-white px-6 py-2 rounded-lg"
          >
            登录
          </button>
        )}
      </div>

      {/* 学习统计 */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="font-bold mb-4">学习统计</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">累计答题</span>
            <span className="font-bold">0 题</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">正确率</span>
            <span className="font-bold text-driving-green">0%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">模拟考试</span>
            <span className="font-bold">0 次</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">学习天数</span>
            <span className="font-bold">0 天</span>
          </div>
        </div>
      </div>

      {/* 菜单 */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <a href="/vip" className="w-full p-4 flex justify-between items-center border-b border-gray-100 hover:bg-gray-50">
          <span className="flex items-center gap-2">
            <span>👑</span>
            <span>VIP 会员</span>
          </span>
          <span className="text-driving-yellow font-bold">开通 →</span>
        </a>
        <button className="w-full p-4 flex justify-between items-center border-b border-gray-100 hover:bg-gray-50">
          <span>设置</span>
          <span className="text-gray-400">→</span>
        </button>
        <button className="w-full p-4 flex justify-between items-center hover:bg-gray-50">
          <span>关于我们</span>
          <span className="text-gray-400">→</span>
        </button>
      </div>
    </div>
  )
}
