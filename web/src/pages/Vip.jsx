import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'

const vipPlans = [
  {
    id: 'vip-week',
    name: '周卡会员',
    duration: '7 天',
    price: 9.9,
    originalPrice: 29.9,
    features: ['1070 道完整题库', 'VIP 专属题目解析', '无广告纯净学习', '离线下载功能'],
    color: 'from-blue-500 to-blue-700'
  },
  {
    id: 'vip-month',
    name: '月卡会员',
    duration: '30 天',
    price: 39.9,
    originalPrice: 89.9,
    popular: true,
    features: ['1070 道完整题库', 'VIP 专属题目解析', '无广告纯净学习', '离线下载功能', '科目二三视频课程', '在线客服优先响应', '考前押题密卷'],
    color: 'from-purple-500 to-purple-700'
  },
  {
    id: 'vip-lifetime',
    name: '终身会员',
    duration: '永久',
    price: 199,
    originalPrice: 599,
    features: ['1070 道完整题库', 'VIP 专属题目解析', '永久无广告', '离线下载功能', '全部视频课程', '专属 1 对 1 客服', '终身免费更新', '考前押题密卷', 'VIP 专属标识'],
    color: 'from-yellow-500 to-orange-600'
  }
]

export default function Vip() {
  const navigate = useNavigate()
  const user = useStore(state => state.user)
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handlePurchase = () => {
    if (!user) {
      navigate('/login')
      return
    }
    // 模拟支付
    alert(`选择套餐：${selectedPlan?.name}\n价格：¥${selectedPlan?.price}\n\n支付功能开发中...`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-indigo-800 pb-20">
      {/* 头部 */}
      <div className="pt-12 pb-8 px-4 text-center text-white">
        <h1 className="text-3xl font-bold mb-2">👑 万通 VIP 会员</h1>
        <p className="opacity-90">开通会员，解锁全部功能 · 题库 + 视频 + 专属服务</p>
      </div>

      {/* VIP 特权 */}
      <div className="bg-white rounded-t-3xl -mt-6 px-4 pt-8 pb-4">
        <h2 className="text-xl font-bold mb-4 text-center">会员特权</h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { icon: '📚', title: '完整题库', desc: '1070 道真题' },
            { icon: '📹', title: '视频教学', desc: '科二/三实操' },
            { icon: '✨', title: '无广告', desc: '纯净学习' },
            { icon: '📥', title: '离线下载', desc: '随时随地学' },
            { icon: '📝', title: 'VIP 解析', desc: '详细解析' },
            { icon: '🎯', title: '考前押题', desc: '密卷预测' }
          ].map((item, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="font-bold text-sm">{item.title}</div>
              <div className="text-gray-500 text-xs">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* VIP 套餐 */}
        <h2 className="text-xl font-bold mb-4 text-center">选择套餐</h2>
        <div className="space-y-4">
          {vipPlans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className={`relative p-4 rounded-2xl border-2 cursor-pointer transition ${
                selectedPlan?.id === plan.id
                  ? 'border-driving-blue bg-blue-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-driving-blue text-white px-4 py-1 rounded-full text-sm font-bold">
                  最受欢迎
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                    <span className="bg-driving-blue text-white px-2 py-0.5 rounded text-xs">
                      {plan.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-bold text-driving-blue">¥{plan.price}</span>
                    <span className="text-gray-400 line-through text-sm">¥{plan.originalPrice}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {plan.features.map((feature, index) => (
                      <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedPlan?.id === plan.id
                    ? 'border-driving-blue bg-driving-blue'
                    : 'border-gray-300'
                }`}>
                  {selectedPlan?.id === plan.id && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 购买按钮 */}
        <button
          onClick={handlePurchase}
          disabled={!selectedPlan}
          className={`w-full py-4 mt-6 rounded-xl font-bold text-lg transition ${
            selectedPlan
              ? 'bg-gradient-to-r from-driving-blue to-purple-600 text-white hover:opacity-90'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {user ? '立即开通' : '登录后购买'}
        </button>

        {/* 说明 */}
        <div className="mt-6 text-center text-gray-500 text-xs">
          <p>自动续费可随时取消</p>
          <p>购买即表示同意《VIP 会员服务协议》</p>
        </div>
      </div>
    </div>
  )
}
