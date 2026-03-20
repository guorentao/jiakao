import { useState } from 'react'
import { Table, Button, Input, Select, Tag, Space, Modal } from 'antd'
import { SearchOutlined, UserDeleteOutlined } from '@ant-design/icons'

const { Option } = Select

// 模拟用户数据
const mockUsers = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  phone: `138${String(i).padStart(8, '0')}`,
  nickname: `学员${String(i + 1).padStart(3, '0')}`,
  subject: i % 2 === 0 ? 1 : 4,
  progress: Math.floor(Math.random() * 100),
  mockExams: Math.floor(Math.random() * 20),
  avgScore: 60 + Math.floor(Math.random() * 40),
  registeredAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  lastLoginAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()
}))

export default function UserManage() {
  const [users] = useState(mockUsers)
  const [filterSubject, setFilterSubject] = useState('all')
  const [searchText, setSearchText] = useState('')

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 60,
      key: 'id'
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      width: 120,
      key: 'phone'
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      key: 'nickname',
      width: 120
    },
    {
      title: '科目',
      dataIndex: 'subject',
      width: 80,
      key: 'subject',
      render: (subject) => (
        <Tag color={subject === 1 ? 'blue' : 'green'}>
          {subject === 1 ? '科目一' : '科目四'}
        </Tag>
      ),
      filters: [
        { text: '科目一', value: 1 },
        { text: '科目四', value: 4 }
      ],
      onFilter: (value, record) => record.subject === value
    },
    {
      title: '学习进度',
      dataIndex: 'progress',
      width: 120,
      key: 'progress',
      render: (progress) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 8, background: '#f0f0f0', borderRadius: 4 }}>
            <div style={{ width: `${progress}%`, height: '100%', background: '#1890ff', borderRadius: 4 }} />
          </div>
          <span>{progress}%</span>
        </div>
      )
    },
    {
      title: '模拟考试',
      dataIndex: 'mockExams',
      width: 80,
      key: 'mockExams',
      render: (count) => `${count}次`
    },
    {
      title: '平均分数',
      dataIndex: 'avgScore',
      width: 80,
      key: 'avgScore',
      render: (score) => (
        <Tag color={score >= 90 ? 'success' : score >= 70 ? 'warning' : 'error'}>
          {score}分
        </Tag>
      )
    },
    {
      title: '注册时间',
      dataIndex: 'registeredAt',
      width: 100,
      key: 'registeredAt'
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginAt',
      width: 100,
      key: 'lastLoginAt'
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Button type="link">详情</Button>
          <Button
            type="link"
            danger
            icon={<UserDeleteOutlined />}
            onClick={() => {
              Modal.confirm({
                title: '确认删除',
                content: `确定要删除用户 ${record.nickname} 吗？`,
                onOk: () => console.log('删除用户', record.id)
              })
            }}
          >
            删除
          </Button>
        </Space>
      )
    }
  ]

  const filteredUsers = users.filter(user => {
    const matchSubject = filterSubject === 'all' || user.subject === parseInt(filterSubject)
    const matchSearch = !searchText || user.phone.includes(searchText) || user.nickname.includes(searchText)
    return matchSubject && matchSearch
  })

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12 }}>
        <Input
          placeholder="搜索手机号/昵称"
          prefix={<SearchOutlined />}
          style={{ width: 300 }}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Select
          value={filterSubject}
          onChange={setFilterSubject}
          style={{ width: 120 }}
        >
          <Option value="all">全部</Option>
          <Option value="1">科目一</Option>
          <Option value="4">科目四</Option>
        </Select>
        <Button>导出数据</Button>
      </div>

      <Table
        columns={columns}
        dataSource={filteredUsers}
        rowKey="id"
        pagination={{
          pageSize: 20,
          showTotal: (total) => `共 ${total} 用户`
        }}
      />
    </div>
  )
}
