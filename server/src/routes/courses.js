const express = require('express');
const router = express.Router();

// 模拟视频课程数据
const courses = [
  {
    id: 'course-sub2-01',
    title: '科目二：倒车入库详解',
    subject: 2,
    duration: '15:30',
    thumbnail: '/thumbnails/reverse-parking.jpg',
    description: '详细讲解倒车入库的技巧和注意事项',
    chapters: [
      { title: '准备工作', duration: '2:30' },
      { title: '右倒库', duration: '5:00' },
      { title: '左倒库', duration: '5:00' },
      { title: '常见问题', duration: '3:00' }
    ],
    isVip: false
  },
  {
    id: 'course-sub2-02',
    title: '科目二：侧方停车',
    subject: 2,
    duration: '12:20',
    thumbnail: '/thumbnails/parallel-parking.jpg',
    description: '侧方停车完整教学',
    chapters: [
      { title: '车位选择', duration: '2:00' },
      { title: '入库技巧', duration: '6:20' },
      { title: '出库技巧', duration: '4:00' }
    ],
    isVip: false
  },
  {
    id: 'course-sub2-03',
    title: '科目二：坡道定点停车与起步',
    subject: 2,
    duration: '10:15',
    thumbnail: '/thumbnails/hill-start.jpg',
    description: '坡道起步不熄火技巧',
    chapters: [
      { title: '定点停车', duration: '4:15' },
      { title: '起步技巧', duration: '6:00' }
    ],
    isVip: false
  },
  {
    id: 'course-sub2-04',
    title: '科目二：直角转弯',
    subject: 2,
    duration: '8:00',
    thumbnail: '/thumbnails/right-angle.jpg',
    description: '直角转弯点位教学',
    isVip: false
  },
  {
    id: 'course-sub2-05',
    title: '科目二：曲线行驶',
    subject: 2,
    duration: '9:30',
    thumbnail: '/thumbnails/s-curve.jpg',
    description: 'S 弯行驶技巧',
    isVip: false
  },
  {
    id: 'course-sub3-01',
    title: '科目三：起步与直线行驶',
    subject: 3,
    duration: '18:00',
    thumbnail: '/thumbnails/straight-drive.jpg',
    description: '科目三基础项目教学',
    isVip: true
  },
  {
    id: 'course-sub3-02',
    title: '科目三：加减档操作',
    subject: 3,
    duration: '14:30',
    thumbnail: '/thumbnails/gear-shift.jpg',
    description: '加减档时机与技巧',
    isVip: true
  },
  {
    id: 'course-sub3-03',
    title: '科目三：变更车道与超车',
    subject: 3,
    duration: '12:00',
    thumbnail: '/thumbnails/overtake.jpg',
    description: '变道超车规范操作',
    isVip: true
  },
  {
    id: 'course-sub3-04',
    title: '科目三：靠边停车',
    subject: 3,
    duration: '11:00',
    thumbnail: '/thumbnails/pull-over.jpg',
    description: '靠边停车满分技巧',
    isVip: true
  },
  {
    id: 'course-sub3-05',
    title: '科目三：夜间灯光模拟',
    subject: 3,
    duration: '16:00',
    thumbnail: '/thumbnails/night-light.jpg',
    description: '灯光模拟考试全解析',
    isVip: true
  }
]

// 获取课程列表
router.get('/', (req, res) => {
  const { subject, vip } = req.query
  
  let filtered = courses
  if (subject) {
    filtered = filtered.filter(c => c.subject === parseInt(subject))
  }
  if (vip === 'true') {
    filtered = filtered.filter(c => c.isVip)
  }
  
  res.json({
    success: true,
    data: { courses: filtered }
  })
})

// 获取课程详情
router.get('/:id', (req, res) => {
  const course = courses.find(c => c.id === req.params.id)
  if (!course) {
    return res.status(404).json({ error: '课程不存在' })
  }
  res.json({ success: true, data: course })
})

module.exports = router
