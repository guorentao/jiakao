import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useStore } from '../store/useStore'

export default function Login() {
  const navigate = useNavigate()
  const login = useStore(state => state.login)
  const [isLogin, setIsLogin] = useState(true)
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
      const response = await axios.post(endpoint, { phone, password })
      
      if (response.data.success) {
        const { user, token } = response.data.data
        login(user, token)
        
        // 保存 token 到 localStorage
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        
        navigate('/')
      }
    } catch (err) {
      setError(err.response?.data?.error || '操作失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center mb-2">
          {isLogin ? '欢迎回来' : '注册账号'}
        </h2>
        <p className="text-gray-500 text-center mb-8">
          {isLogin ? '登录继续学习' : '创建你的学习账号'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-2">手机号</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="请输入手机号"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-driving-blue"
              required
              pattern="[0-9]{11}"
              title="请输入 11 位手机号"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-2">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-driving-blue"
              required
              minLength={6}
              title="密码至少 6 位"
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold transition ${
              loading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-driving-blue text-white hover:opacity-90'
            }`}
          >
            {loading ? '处理中...' : isLogin ? '登录' : '注册'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
            }}
            className="text-driving-blue hover:underline"
          >
            {isLogin ? '没有账号？去注册' : '已有账号？去登录'}
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">
            不登录也可以继续使用
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full mt-3 py-3 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200"
          >
            随便逛逛
          </button>
        </div>
      </div>
    </div>
  )
}
