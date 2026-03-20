import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { useEffect } from 'react'

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useStore(state => state.user)
  const logout = useStore(state => state.logout)

  // 从 localStorage 恢复登录状态
  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    if (token && savedUser && !user) {
      login(JSON.parse(savedUser), token)
    }
  }, [])

  const login = useStore(state => state.login)
  
  const navItems = [
    { path: '/', label: '首页' },
    { path: '/practice', label: '题库' },
    { path: '/exam', label: '考试' },
    { path: '/wrong', label: '错题' },
    { path: '/vip', label: 'VIP' },
    { path: '/school', label: '驾校入驻' },
    { path: '/coach', label: '教练注册' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 - PC 版 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        {/* 顶部工具栏 */}
        <div className="bg-gray-900 text-gray-300 text-sm py-2">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span>🚗 万通驾考 - 专业驾照考试培训平台</span>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <span className="text-gray-400">欢迎，{user.nickname}</span>
                  <button
                    onClick={() => {
                      logout()
                      localStorage.removeItem('token')
                      localStorage.removeItem('user')
                      navigate('/login')
                    }}
                    className="hover:text-white"
                  >
                    退出登录
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:text-white">登录</Link>
                  <span className="text-gray-600">|</span>
                  <Link to="/login" className="hover:text-white">注册</Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 主导航 */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">🚗</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">万通驾考</h1>
                <p className="text-xs text-gray-500">Wantong Driving</p>
              </div>
            </Link>
            
            <nav className="flex items-center gap-2">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-6 py-3 rounded-lg font-semibold text-lg transition ${
                    location.pathname === item.path
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-6">
              <div className="text-right border-r border-gray-300 pr-6">
                <div className="text-xs text-gray-500">咨询热线</div>
                <div className="text-lg font-bold text-blue-600">400-888-8888</div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg" title="分享网站">
                  <span className="text-xl">📤</span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg" title="APP 下载">
                  <span className="text-xl">📱</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 - PC 宽屏 */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-gray-400 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold mb-4">关于万通</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white">关于我们</Link></li>
                <li><Link to="/" className="hover:text-white">联系我们</Link></li>
                <li><Link to="/" className="hover:text-white">加入我们</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">学习服务</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/practice" className="hover:text-white">在线题库</Link></li>
                <li><Link to="/exam" className="hover:text-white">模拟考试</Link></li>
                <li><Link to="/vip" className="hover:text-white">VIP 会员</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">帮助中心</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white">常见问题</Link></li>
                <li><Link to="/" className="hover:text-white">使用指南</Link></li>
                <li><Link to="/" className="hover:text-white">客服支持</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">联系方式</h3>
              <ul className="space-y-2 text-sm">
                <li>📞 400-888-8888</li>
                <li>📧客服@wantong.com</li>
                <li>📍 北京市朝阳区</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© 2026 万通驾考 版权所有 | 京 ICP 备 12345678 号</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
