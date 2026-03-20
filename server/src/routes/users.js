const express = require('express');
const router = express.Router();

// 用户学习进度
const userProgress = new Map();

// 获取学习进度
router.get('/:userId/progress', (req, res) => {
  const { userId } = req.params;
  
  let progress = userProgress.get(userId);
  if (!progress) {
    progress = {
      userId,
      subject1: { completed: 0, total: 1000, mockExams: [] },
      subject4: { completed: 0, total: 500, mockExams: [] },
      wrongQuestions: [],
      lastStudyTime: null
    };
    userProgress.set(userId, progress);
  }
  
  res.json({ success: true, data: progress });
});

// 更新学习进度
router.post('/:userId/progress', (req, res) => {
  const { userId } = req.params;
  const { subject, questionId, isCorrect } = req.body;
  
  let progress = userProgress.get(userId);
  if (!progress) {
    progress = {
      userId,
      subject1: { completed: 0, total: 1000, mockExams: [] },
      subject4: { completed: 0, total: 500, mockExams: [] },
      wrongQuestions: [],
      lastStudyTime: null
    };
  }
  
  if (subject === 1 || subject === 4) {
    progress[`subject${subject}`].completed++;
  }
  
  if (!isCorrect) {
    progress.wrongQuestions.push({ questionId, subject, timestamp: new Date().toISOString() });
  }
  
  progress.lastStudyTime = new Date().toISOString();
  userProgress.set(userId, progress);
  
  res.json({ success: true, data: progress });
});

// 获取错题本
router.get('/:userId/wrong-questions', (req, res) => {
  const { userId } = req.params;
  const progress = userProgress.get(userId);
  
  if (!progress) {
    return res.json({ success: true, data: { questions: [] } });
  }
  
  res.json({ success: true, data: { questions: progress.wrongQuestions } });
});

module.exports = router;
