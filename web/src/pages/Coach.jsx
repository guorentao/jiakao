import { useState } from 'react'

export default function Coach() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    school: '',
    experience: '',
    certificate: '',
    description: ''
  })

  const benefits = [
    { icon: '💰', title: '增加收入', desc: '学员报名获得佣金奖励' },
    { icon: '📱', title: '个人品牌', desc: '打造个人教学品牌' },
    { icon: '👥', title: '更多生源', desc: '平台推荐优质学员' },
    { icon: '🎓', title: '教学资源', desc: '免费使用教学资料' },
    { icon: '📊', title: '学员管理', desc: '轻松管理学员进度' },
    { icon: '⭐', title: '荣誉认证', desc: '优秀教练官方认证' },
  ]

  const coaches = [
    { name: '张教练', city: '北京', students: '500+', rate: '98%', tags: ['耐心细致', '通过率高'] },
    { name: '李教练', city: '上海', students: '420+', rate: '96%', tags: ['经验丰富', '幽默风趣'] },
    { name: '王教练', city: '广州', students: '380+', rate: '97%', tags: ['方法独特', '口碑好'] },
    { name: '赵教练', city: '深圳', students: '350+', rate: '95%', tags: ['认真负责', '易沟通'] },
  ]

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-orange-600 to-red-700 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3">🎓 教练注册</h1>
            <p className="text-xl text-orange-100">加入万通驾考，打造个人教学品牌</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">2000+</div>
            <div className="text-orange-200">认证教练</div>
          </div>
        </div>
      </div>

      {/* 明星教练展示 */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">明星教练</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {coaches.map((coach, index) => (
            <div key={index} className="p-4 rounded-xl border border-gray-100 hover:border-orange-300 hover:shadow-md transition">
              <div className="text-4xl mb-3">👨‍🏫</div>
              <h3 className="font-bold text-lg mb-2">{coach.name}</h3>
              <div className="text-sm text-gray-600 mb-1">📍 {coach.city}</div>
              <div className="text-sm text-gray-600 mb-1">👥 学员 {coach.students}</div>
              <div className="text-sm text-orange-600 font-bold mb-2">通过率 {coach.rate}</div>
              <div className="flex flex-wrap gap-1">
                {coach.tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 注册优势 */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">注册优势</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((item, index) => (
            <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-orange-300 hover:shadow-md transition">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 注册表单 */}
      <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <h2 className="text-2xl font-bold mb-2">立即申请成为教练</h2>
        <p className="text-gray-600 mb-6">填写以下信息，审核通过后即可接单教学</p>

        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">姓名 *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="请输入真实姓名"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">联系电话 *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="请输入手机号"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">所在城市 *</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option>请选择城市</option>
                <option>北京市</option>
                <option>上海市</option>
                <option>广州市</option>
                <option>深圳市</option>
                <option>其他</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">所属驾校</label>
              <input
                type="text"
                value={formData.school}
                onChange={(e) => setFormData({...formData, school: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="请输入驾校名称"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">教龄</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option>请选择教龄</option>
                <option>1-3 年</option>
                <option>3-5 年</option>
                <option>5-10 年</option>
                <option>10 年以上</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">教练证编号</label>
              <input
                type="text"
                value={formData.certificate}
                onChange={(e) => setFormData({...formData, certificate: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="请输入教练证编号"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">个人简介</label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="请介绍您的教学经验和特色"
            />
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded-lg p-4">
            <h4 className="font-bold text-orange-800 mb-2">📋 入驻须知</h4>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>✓ 需提供真实有效的教练资格证书</li>
              <li>✓ 需通过平台审核和培训</li>
              <li>✓ 遵守平台教学服务规范</li>
              <li>✓ 学员报名可获得 20% 佣金奖励</li>
            </ul>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="px-8 py-4 bg-orange-600 text-white rounded-lg font-bold text-lg hover:bg-orange-700 transition"
            >
              提交申请
            </button>
            <span className="text-gray-500 text-sm">或直接拨打热线：400-888-8888</span>
          </div>
        </form>
      </div>

      {/* 注册流程 */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-8 border border-orange-100">
        <h2 className="text-2xl font-bold mb-6 text-center">注册流程</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { step: '1', title: '在线申请', desc: '填写注册信息' },
            { step: '2', title: '资质审核', desc: '1-3 个工作日' },
            { step: '3', title: '培训认证', desc: '线上培训考核' },
            { step: '4', title: '正式入驻', desc: '开始接单教学' },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-orange-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                {item.step}
              </div>
              <h3 className="font-bold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
