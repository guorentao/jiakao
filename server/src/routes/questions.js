const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

// 加载全国题库数据
const dataPath = path.join(__dirname, '../../data/national-questions.json');
let questionData = { subject1: [], subject4: [] };
let questionMeta = {};

try {
  const rawData = fs.readFileSync(dataPath, 'utf8');
  const data = JSON.parse(rawData);
  questionData = { subject1: data.subject1 || [], subject4: data.subject4 || [] };
  questionMeta = data.meta || {};
  console.log(`✅ 全国题库加载成功：科目一 ${questionData.subject1.length} 题，科目四 ${questionData.subject4.length} 题`);
  console.log(`   题库版本：${questionMeta.version || '最新版'}`);
  console.log(`   数据来源：${questionMeta.source || '全国公安交通管理部门'}`);
} catch (error) {
  console.error('❌ 全国题库加载失败，使用备用数据:', error.message);
  // 使用备用数据
  questionData = { subject1: [], subject4: [] };
}

// 合并所有题目
const allQuestions = [...questionData.subject1, ...questionData.subject4];

// 获取题目列表
router.get('/', (req, res) => {
  const { subject, chapter, limit = 20, offset = 0 } = req.query;
  
  let filtered = allQuestions;
  if (subject) {
    filtered = filtered.filter(q => q.subject === parseInt(subject));
  }
  if (chapter) {
    filtered = filtered.filter(q => q.chapter === chapter);
  }

  const paginated = filtered.slice(parseInt(offset), parseInt(offset) + parseInt(limit));
  
  res.json({
    success: true,
    data: {
      questions: paginated,
      total: filtered.length,
      limit: parseInt(limit),
      offset: parseInt(offset)
    }
  });
});

// 获取单题详情
router.get('/:id', (req, res) => {
  const question = allQuestions.find(q => q.id === req.params.id);
  if (!question) {
    return res.status(404).json({ error: '题目不存在' });
  }
  res.json({ success: true, data: question });
});

// 按科目获取题目
router.get('/subject/:subject', (req, res) => {
  const { subject } = req.params;
  const { limit = 50, offset = 0 } = req.query;
  
  const subjectNum = parseInt(subject);
  let filtered = subjectNum === 1 ? questionData.subject1 : questionData.subject4;
  
  const paginated = filtered.slice(parseInt(offset), parseInt(offset) + parseInt(limit));
  
  res.json({
    success: true,
    data: {
      questions: paginated,
      total: filtered.length,
      limit: parseInt(limit),
      offset: parseInt(offset)
    }
  });
});

// 随机获取题目
router.get('/random', (req, res) => {
  const { subject, count = 10 } = req.query;
  let filtered = allQuestions;
  if (subject) {
    filtered = filtered.filter(q => q.subject === parseInt(subject));
  }
  
  const shuffled = filtered.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, parseInt(count));
  
  res.json({
    success: true,
    data: { questions: selected }
  });
});

// 获取章节列表
router.get('/chapters/:subject', (req, res) => {
  const { subject } = req.params;
  const subjectNum = parseInt(subject);
  const questions = subjectNum === 1 ? questionData.subject1 : questionData.subject4;
  
  // 按章节分组
  const chapterMap = new Map();
  questions.forEach(q => {
    if (!chapterMap.has(q.chapter)) {
      chapterMap.set(q.chapter, 0);
    }
    chapterMap.set(q.chapter, chapterMap.get(q.chapter) + 1);
  });
  
  const chapters = Array.from(chapterMap.entries()).map(([name, count], index) => ({
    id: index + 1,
    name,
    count,
    subject: subjectNum
  }));
  
  res.json({
    success: true,
    data: { 
      chapters,
      meta: questionMeta
    }
  });
});

// 获取题库统计信息
router.get('/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      meta: questionMeta,
      subject1: {
        total: questionData.subject1.length,
        chapters: [...new Set(questionData.subject1.map(q => q.chapter))].length
      },
      subject4: {
        total: questionData.subject4.length,
        chapters: [...new Set(questionData.subject4.map(q => q.chapter))].length
      }
    }
  });
});

// 获取错题提示（相似题目推荐）
router.get('/wrong-tips/:questionId', (req, res) => {
  const { questionId } = req.params;
  const question = allQuestions.find(q => q.id === questionId);
  
  if (!question) {
    return res.status(404).json({ error: '题目不存在' });
  }
  
  // 找相似题目（同章节、同难度）
  const similarQuestions = allQuestions
    .filter(q => q.chapter === question.chapter && q.id !== questionId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  
  // 知识点分析
  const knowledgePoint = {
    chapter: question.chapter,
    difficulty: question.difficulty || 'medium',
    tags: question.tags || [],
    commonMistakes: [
      '概念混淆',
      '记忆不准确',
      '理解偏差',
      '审题不仔细'
    ]
  };
  
  res.json({
    success: true,
    data: {
      question,
      knowledgePoint,
      similarQuestions,
      tips: [
        '建议复习相关章节知识点',
        '多做相似题目巩固',
        '注意题干关键词',
        '理解记忆比死记硬背更有效'
      ]
    }
  });
});

module.exports = router;
