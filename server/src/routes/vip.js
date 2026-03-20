const express = require('express');
const router = express.Router();

// VIP 套餐配置
const vipPlans = [
  {
    id: 'vip-week',
    name: '周卡会员',
    duration: 7,
    durationUnit: 'day',
    price: 9.9,
    originalPrice: 19.9,
    features: [
      '解锁全部题库',
      'VIP 专属解析',
      '去广告',
      '离线下载'
    ]
  },
  {
    id: 'vip-month',
    name: '月卡会员',
    duration: 30,
    durationUnit: 'day',
    price: 29.9,
    originalPrice: 59.9,
    popular: true,
    features: [
      '解锁全部题库',
      'VIP 专属解析',
      '去广告',
      '离线下载',
      '视频课程',
      '优先客服'
    ]
  },
  {
    id: 'vip-lifetime',
    name: '终身会员',
    duration: 999999,
    durationUnit: 'day',
    price: 199,
    originalPrice: 399,
    features: [
      '解锁全部题库',
      'VIP 专属解析',
      '永久去广告',
      '离线下载',
      '全部视频课程',
      '专属客服',
      '更新免费'
    ]
  }
]

// 模拟 VIP 用户数据
const vipUsers = new Map()

// 获取 VIP 套餐列表
router.get('/plans', (req, res) => {
  res.json({
    success: true,
    data: { plans: vipPlans }
  })
})

// 检查 VIP 状态
router.get('/status', (req, res) => {
  const userId = req.query.userId
  
  if (!userId) {
    return res.json({
      success: true,
      data: { isVip: false }
    })
  }

  const vipInfo = vipUsers.get(userId)
  if (vipInfo && vipInfo.expiresAt > Date.now()) {
    res.json({
      success: true,
      data: {
        isVip: true,
        planId: vipInfo.planId,
        expiresAt: vipInfo.expiresAt,
        remainingDays: Math.ceil((vipInfo.expiresAt - Date.now()) / (1000 * 60 * 60 * 24))
      }
    })
  } else {
    res.json({
      success: true,
      data: { isVip: false }
    })
  }
})

// 购买 VIP
router.post('/purchase', (req, res) => {
  const { userId, planId } = req.body
  
  const plan = vipPlans.find(p => p.id === planId)
  if (!plan) {
    return res.status(400).json({ error: '无效的套餐' })
  }

  // 模拟支付流程
  const expiresAt = Date.now() + plan.duration * 24 * 60 * 60 * 1000
  
  vipUsers.set(userId, {
    planId,
    purchasedAt: Date.now(),
    expiresAt
  })

  res.json({
    success: true,
    data: {
      orderId: `order_${Date.now()}`,
      planId,
      expiresAt,
      message: '购买成功'
    }
  })
})

// VIP 专属题库
router.get('/questions', (req, res) => {
  const { userId } = req.query
  
  const vipInfo = vipUsers.get(userId)
  const isVip = vipInfo && vipInfo.expiresAt > Date.now()
  
  if (!isVip) {
    return res.status(403).json({ 
      error: '需要 VIP 会员',
      upgradeRequired: true
    })
  }

  // 返回 VIP 专属题目
  res.json({
    success: true,
    data: {
      questions: [
        {
          id: 'vip-1',
          type: 'single',
          subject: 1,
          chapter: 'VIP 专属题库',
          question: '这是一道 VIP 专属题目',
          options: ['A. 选项 1', 'B. 选项 2', 'C. 选项 3', 'D. 选项 4'],
          answer: 'A',
          explanation: 'VIP 专属详细解析'
        }
      ]
    }
  })
})

module.exports = router
