import { useState } from 'react'
import { Table, Button, Input, Select, Modal, Form, message, Space, Tag } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons'

const { Option } = Select

// 模拟题库数据
const mockQuestions = [
  {
    id: '1',
    subject: 1,
    chapter: '道路交通安全法律法规',
    question: '机动车经____登记后，方可上道路行驶。',
    options: ['A. 道路运输管理机构', 'B. 公安机关交通管理部门', 'C. 工商部门', 'D. 税务部门'],
    answer: 'B',
    type: 'single'
  },
  {
    id: '2',
    subject: 1,
    chapter: '交通信号',
    question: '红灯亮时，车辆应当？',
    options: ['A. 加速通过', 'B. 停在停止线内', 'C. 缓慢通过', 'D. 绕行通过'],
    answer: 'B',
    type: 'single'
  }
]

export default function QuestionManage() {
  const [questions] = useState(mockQuestions)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [filterSubject, setFilterSubject] = useState('all')
  const [searchText, setSearchText] = useState('')

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
      key: 'id'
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
      title: '章节',
      dataIndex: 'chapter',
      key: 'chapter',
      width: 200
    },
    {
      title: '题目',
      dataIndex: 'question',
      key: 'question',
      ellipsis: true
    },
    {
      title: '答案',
      dataIndex: 'answer',
      width: 80,
      key: 'answer',
      render: (answer) => <Tag color="success">{answer}</Tag>
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditingQuestion(record)
              setIsModalVisible(true)
            }}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              Modal.confirm({
                title: '确认删除',
                content: '确定要删除这道题吗？',
                onOk: () => message.success('删除成功')
              })
            }}
          >
            删除
          </Button>
        </Space>
      )
    }
  ]

  const filteredQuestions = questions.filter(q => {
    const matchSubject = filterSubject === 'all' || q.subject === parseInt(filterSubject)
    const matchSearch = !searchText || q.question.includes(searchText)
    return matchSubject && matchSearch
  })

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12 }}>
        <Input
          placeholder="搜索题目"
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
        <Button type="primary" icon={<PlusOutlined />}>
          添加题目
        </Button>
        <Button>导入题库</Button>
        <Button>导出题库</Button>
      </div>

      <Table
        columns={columns}
        dataSource={filteredQuestions}
        rowKey="id"
        pagination={{
          pageSize: 20,
          showTotal: (total) => `共 ${total} 题`
        }}
      />

      <Modal
        title={editingQuestion ? '编辑题目' : '添加题目'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          setEditingQuestion(null)
        }}
        footer={null}
        width={800}
      >
        <Form layout="vertical">
          <Form.Item label="科目" required>
            <Select defaultValue={editingQuestion?.subject || 1}>
              <Option value={1}>科目一</Option>
              <Option value={4}>科目四</Option>
            </Select>
          </Form.Item>
          <Form.Item label="章节" required>
            <Input defaultValue={editingQuestion?.chapter} />
          </Form.Item>
          <Form.Item label="题目" required>
            <Input.TextArea rows={4} defaultValue={editingQuestion?.question} />
          </Form.Item>
          <Form.Item label="选项" required>
            <Input.TextArea rows={4} defaultValue={editingQuestion?.options?.join('\n')} />
          </Form.Item>
          <Form.Item label="答案" required>
            <Input defaultValue={editingQuestion?.answer} style={{ width: 100 }} />
          </Form.Item>
          <Form.Item label="解析">
            <Input.TextArea rows={3} defaultValue={editingQuestion?.explanation} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              保存
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
