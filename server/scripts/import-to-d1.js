// 万通驾考题库导入脚本 - Cloudflare D1
// 用法：node scripts/import-to-d1.js

const fs = require('fs');
const path = require('path');

// 读取题库数据
const dataPath = path.join(__dirname, '../data/national-questions.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

console.log('📚 正在加载题库数据...');

let questions = [];

// 处理科目一题目
if (data.subject1) {
  console.log(`📖 科目一题目：${data.subject1.length} 道`);
  data.subject1.forEach(q => {
    questions.push({
      id: q.id,
      subject: '1',
      chapter: q.chapter || '',
      type: q.type === 'judge' ? 'judge' : 'single',
      question: q.question,
      options: JSON.stringify(q.options || []),
      answer: q.answer,
      explanation: q.explanation || '',
      image_url: q.imageUrl || ''
    });
  });
}

// 处理科目四题目
if (data.subject4) {
  console.log(`📖 科目四题目：${data.subject4.length} 道`);
  data.subject4.forEach(q => {
    questions.push({
      id: q.id,
      subject: '4',
      chapter: q.chapter || '',
      type: q.type === 'judge' ? 'judge' : 'single',
      question: q.question,
      options: JSON.stringify(q.options || []),
      answer: q.answer,
      explanation: q.explanation || '',
      image_url: q.imageUrl || ''
    });
  });
}

console.log(`✅ 总共 ${questions.length} 道题目`);

// 生成 SQL 插入语句（分批处理，每批 100 条）
const BATCH_SIZE = 100;
const sqlFile = path.join(__dirname, '../db/insert-questions.sql');

let sql = '-- 万通驾考题库数据\n\n';
sql += 'BEGIN TRANSACTION;\n\n';

for (let i = 0; i < questions.length; i += BATCH_SIZE) {
  const batch = questions.slice(i, i + BATCH_SIZE);
  
  batch.forEach(q => {
    // 转义单引号
    const question = q.question.replace(/'/g, "''");
    const options = q.options.replace(/'/g, "''");
    const answer = q.answer.replace(/'/g, "''");
    const explanation = q.explanation.replace(/'/g, "''");
    const chapter = q.chapter.replace(/'/g, "''");
    
    sql += `INSERT OR REPLACE INTO questions (id, subject, chapter, type, question, options, answer, explanation, image_url)
VALUES ('${q.id}', '${q.subject}', '${chapter}', '${q.type}', '${question}', '${options}', '${answer}', '${explanation}', '${q.image_url}');
`;
  });
  
  sql += `\n-- Batch ${Math.floor(i / BATCH_SIZE) + 1}\n`;
}

sql += '\nCOMMIT;\n';

fs.writeFileSync(sqlFile, sql);
console.log(`📝 SQL 文件已生成：${sqlFile}`);
console.log(`📊 文件大小：${(fs.statSync(sqlFile).size / 1024 / 1024).toFixed(2)} MB`);
console.log('\n✅ 完成！现在可以运行以下命令导入数据：');
console.log('   wrangler d1 execute wantong-driving-test --file=db/insert-questions.sql --remote\n');
