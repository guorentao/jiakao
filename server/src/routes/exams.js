const express = require('express');
const router = express.Router();

// 模拟考试记录
const examRecords = new Map();

// 开始考试
router.post('/start', (req, res) => {
  const { subject, userId } = req.body;
  
  const examId = `exam_${Date.now()}`;
  const record = {
    id: examId,
    userId,
    subject,
    startTime: new Date().toISOString(),
    questions: [],
    answers: {},
    status: 'ongoing'
  };
  
  examRecords.set(examId, record);
  
  res.json({
    success: true,
    data: {
      examId,
      duration: 45 * 60, // 45 分钟
      totalQuestions: 50
    }
  });
});

// 提交答案
router.post('/:examId/submit', (req, res) => {
  const { examId } = req.params;
  const { answers } = req.body;
  
  const record = examRecords.get(examId);
  if (!record) {
    return res.status(404).json({ error: '考试记录不存在' });
  }
  
  // 计算分数（简化版）
  const totalQuestions = 50;
  const correctCount = Object.values(answers).filter(a => a.isCorrect).length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const passed = score >= 90;
  
  record.answers = answers;
  record.endTime = new Date().toISOString();
  record.status = 'completed';
  record.score = score;
  record.passed = passed;
  
  res.json({
    success: true,
    data: {
      score,
      passed,
      correctCount,
      totalQuestions,
      duration: Date.now() - new Date(record.startTime).getTime()
    }
  });
});

// 获取考试记录
router.get('/:examId/result', (req, res) => {
  const record = examRecords.get(req.params.examId);
  if (!record) {
    return res.status(404).json({ error: '考试记录不存在' });
  }
  
  res.json({ success: true, data: record });
});

module.exports = router;
