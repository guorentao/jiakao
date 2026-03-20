import { useState } from 'react'

export default function School() {
  const [formData, setFormData] = useState({
    schoolName: '',
    contactName: '',
    phone: '',
    city: '',
    students: '',
    description: ''
  })

  const benefits = [
    { icon: '📊', title: '学员管理系统', desc: '实时追踪学员学习进度' },
    { icon: '📈', title: '通过率统计', desc: '数据分析提升教学质量' },
    { icon: '🎯', title: '专属题库', desc: '可定制驾校专属题目' },
    { icon: '💰', title: '优惠价格', desc: '团购优惠，成本低廉' },
    { icon: '📱', title: '品牌展示', desc: '提升驾校品牌形象' },
    { icon: '🎓', title: '教练管理', desc: '教练绩效一目了然' },
  ]

  const schools = [
    { name: '北京通达驾校', city: '北京', students: '5000+', rate: '92%' },
    { name: '上海顺达驾校', city: '上海', students: '3800+', rate: '89%' },
    { name: '广州平安驾校', city: '广州', students: '4200+', rate: '91%' },
    { name: '深圳速达驾校', city: '深圳', students: '3500+', rate: '88%' },
  ]

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-green-600 to-teal-700 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3">🏫 驾校入驻</h1>
            <p className="text-xl text-green-100">携手万通驾考，提升教学质量和通过率</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">500+</div>
            <div className="text-green-200">合作驾校</div>
          </div>
        </div>
      </div>

      {/* 合作驾校展示 */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">已入驻驾校</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {schools.map((school, index) => (
            <div key={index} className="p-4 rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-md transition">
              <div className="text-3xl mb-3">🏫</div>
              <h3 className="font-bold text-lg mb-2">{school.name}</h3>
              <div className="text-sm text-gray-600 mb-1">📍 {school.city}</div>
              <div className="text-sm text-gray-600 mb-1">👥 学员 {school.students}</div>
              <div className="text-sm text-green-600 font-bold">通过率 {school.rate}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 合作优势 */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">合作优势</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((item, index) => (
            <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-green-300 hover:shadow-md transition">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 入驻表单 */}
      <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <h2 className="text-2xl font-bold mb-2">立即申请入驻</h2>
        <p className="text-gray-600 mb-6">填写以下信息，我们的工作人员会在 24 小时内联系您</p>

        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">驾校名称 *</label>
              <input
                type="text"
                value={formData.schoolName}
                onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="请输入驾校全称"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">所在城市 *</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>请选择城市</option>
                <option>北京市</option>
                <option>上海市</option>
                <option>广州市</option>
                <option>深圳市</option>
                <option>其他</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">联系人 *</label>
              <input
                type="text"
                value={formData.contactName}
                onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="请输入联系人姓名"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">联系电话 *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="请输入手机号"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">学员规模</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>请选择学员规模</option>
              <option>1000 人以下</option>
              <option>1000-3000 人</option>
              <option>3000-5000 人</option>
              <option>5000 人以上</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">驾校简介</label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="请简单介绍驾校情况"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="px-8 py-4 bg-green-600 text-white rounded-lg font-bold text-lg hover:bg-green-700 transition"
            >
              提交申请
            </button>
            <span className="text-gray-500 text-sm">或直接拨打热线：400-888-8888</span>
          </div>
        </form>
      </div>

      {/* 合作流程 */}
      <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-8 border border-green-100">
        <h2 className="text-2xl font-bold mb-6 text-center">合作流程</h2>
        <div className="grid md:grid-cols-5 gap-4">
          {[
            { step: '1', title: '提交申请', desc: '在线填写入驻申请' },
            { step: '2', title: '客服联系', desc: '24 小时内回电沟通' },
            { step: '3', title: '签订合同', desc: '确认合作细节' },
            { step: '4', title: '系统培训', desc: '使用培训和技术支持' },
            { step: '5', title: '正式入驻', desc: '开启合作之旅' },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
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
