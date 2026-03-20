import { useState } from 'react'
import { Layout, Menu } from 'antd'
import {
  BookOutlined,
  QuestionCircleOutlined,
  FileTextOutlined,
  UserOutlined,
  SettingOutlined,
  DashboardOutlined,
  VideoCameraOutlined,
  CrownOutlined,
} from '@ant-design/icons'
import Dashboard from './pages/Dashboard'
import QuestionManage from './pages/QuestionManage'
import UserManage from './pages/UserManage'

const { Header, Sider, Content } = Layout

function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const menuItems = [
    { key: 'dashboard', icon: <DashboardOutlined />, label: '数据看板' },
    { key: 'questions', icon: <QuestionCircleOutlined />, label: '题库管理' },
    { key: 'users', icon: <UserOutlined />, label: '用户管理' },
    { key: 'exams', icon: <FileTextOutlined />, label: '考试记录' },
    { key: 'courses', icon: <VideoCameraOutlined />, label: '视频课程' },
    { key: 'vip', icon: <CrownOutlined />, label: 'VIP 管理' },
    { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'questions':
        return <QuestionManage />
      case 'users':
        return <UserManage />
      default:
        return (
          <div style={{ textAlign: 'center', padding: '100px 0', color: '#999' }}>
            <DashboardOutlined style={{ fontSize: 64, marginBottom: 16 }} />
            <p>{menuItems.find(item => item.key === currentPage)?.label}功能开发中...</p>
          </div>
        )
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
        <div style={{ 
          height: 32, 
          margin: 16, 
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          {collapsed ? '🚗' : '万通驾考 管理后台'}
        </div>
        <Menu 
          theme="dark" 
          defaultSelectedKeys={['dashboard']} 
          mode="inline" 
          items={menuItems}
          onClick={({ key }) => setCurrentPage(key)}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 24px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0 }}>万通驾考管理系统</h2>
          <div>管理员</div>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', minHeight: 360 }}>
          {renderPage()}
        </Content>
      </Layout>
    </Layout>
  )
}

export default App
