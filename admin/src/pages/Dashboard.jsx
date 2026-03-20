import { Card, Row, Col, Statistic, Progress, Table } from 'antd'
import {
  UserOutlined,
  BookOutlined,
  CheckCircleOutlined,
  RiseOutlined
} from '@ant-design/icons'

// 模拟统计数据
const statsData = {
  totalUsers: 12580,
  newUsersToday: 156,
  totalQuestions: 1070,
  activeUsers: 3240,
  avgScore: 85.6,
  passRate: 78.5
}

// 最近注册用户
const recentUsers = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  phone: `138${String(i).padStart(8, '0')}`,
  nickname: `学员${String(i + 1).padStart(3, '0')}`,
  subject: i % 2 === 0 ? 1 : 4,
  registeredAt: new Date(Date.now() - i * 2 * 60 * 60 * 1000).toLocaleString()
}))

export default function Dashboard() {
  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '手机号', dataIndex: 'phone', width: 120 },
    { title: '昵称', dataIndex: 'nickname' },
    {
      title: '科目',
      dataIndex: 'subject',
      width: 80,
      render: (subject) => subject === 1 ? '科目一' : '科目四'
    },
    { title: '注册时间', dataIndex: 'registeredAt', width: 180 }
  ]

  return (
    <div>
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderTop: '3px solid #1890ff' }}>
            <Statistic
              title="累计学员"
              value={statsData.totalUsers}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div style={{ marginTop: 8, color: '#52c41a' }}>
              <RiseOutlined /> 今日新增 {statsData.newUsersToday} 人
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderTop: '3px solid #722ed1' }}>
            <Statistic
              title="题库总量"
              value={statsData.totalQuestions}
              prefix={<BookOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
            <div style={{ marginTop: 8, fontSize: 14, color: '#666' }}>
              科目一 570 题 | 科目四 500 题
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderTop: '3px solid #52c41a' }}>
            <Statistic
              title="活跃学员"
              value={statsData.activeUsers}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Progress
              percent={(statsData.activeUsers / statsData.totalUsers * 100).toFixed(1)}
              style={{ marginTop: 8 }}
              size="small"
              strokeColor="#52c41a"
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderTop: '3px solid #faad14' }}>
            <Statistic
              title="平均通过率"
              value={statsData.passRate}
              suffix="%"
              prefix={<RiseOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            <div style={{ marginTop: 8, fontSize: 14, color: '#666' }}>
              平均分 {statsData.avgScore} 分
            </div>
          </Card>
        </Col>
      </Row>

      {/* 品牌信息 */}
      <Card style={{ marginBottom: 24, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div style={{ color: 'white', padding: '16px' }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>🚗 万通驾考管理系统</h3>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>专业驾照考试培训平台 · 1070 道真题 · 视频教学 · 助您轻松拿驾照</p>
        </div>
      </Card>

      {/* 最近注册用户 */}
      <Card title="最近注册用户" style={{ marginBottom: 24 }}>
        <Table
          columns={columns}
          dataSource={recentUsers}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>

      {/* 学习数据趋势 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="每日新增用户">
            <div style={{ height: 200, display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              {Array.from({ length: 7 }, (_, i) => {
                const height = 40 + Math.random() * 60
                return (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div
                      style={{
                        width: '100%',
                        height: `${height}%`,
                        background: '#1890ff',
                        borderRadius: 4
                      }}
                    />
                    <div style={{ fontSize: 12, color: '#666', marginTop: 8 }}>
                      {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][i]}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="科目分布">
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
              <div style={{ position: 'relative', width: 150, height: 150 }}>
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="#1890ff" />
                  <circle cx="50" cy="50" r="40" fill="#722ed1" strokeDasharray="180 251" transform="rotate(-90 50 50)" />
                </svg>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                  <div style={{ fontSize: 20, fontWeight: 'bold' }}>12580</div>
                  <div style={{ fontSize: 12, color: '#666' }}>总用户</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 12, height: 12, background: '#1890ff', borderRadius: 2 }} />
                <span>科目一 58%</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 12, height: 12, background: '#722ed1', borderRadius: 2 }} />
                <span>科目四 42%</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
