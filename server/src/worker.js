// 万通驾考 API - Cloudflare Workers 版本
// 兼容 D1 数据库

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      // 健康检查
      if (path === '/health') {
        return jsonResponse({ status: 'ok', timestamp: new Date().toISOString() });
      }

      // API 路由
      if (path.startsWith('/api/')) {
        return handleApi(request, env, path);
      }

      // 404
      return jsonResponse({ error: 'Not Found' }, 404);
    } catch (error) {
      console.error('Error:', error);
      return jsonResponse({ error: error.message }, 500);
    }
  },
};

async function handleApi(request, env, path) {
  const url = new URL(request.url);
  const method = request.method;

  // === 题目相关 API ===
  if (path === '/api/questions') {
    if (method === 'GET') {
      const subject = url.searchParams.get('subject') || '1';
      const chapter = url.searchParams.get('chapter');
      const limit = parseInt(url.searchParams.get('limit')) || 20;
      const offset = parseInt(url.searchParams.get('offset')) || 0;

      let query = 'SELECT * FROM questions WHERE subject = ?';
      let params = [subject];

      if (chapter) {
        query += ' AND chapter = ?';
        params.push(chapter);
      }

      query += ' LIMIT ? OFFSET ?';
      params.push(limit, offset);

      const { results } = await env.DB.prepare(query).bind(...params).all();
      return jsonResponse({ questions: results || [] });
    }
  }

  if (path.startsWith('/api/questions/')) {
    const id = path.split('/').pop();
    if (method === 'GET') {
      const { results } = await env.DB.prepare('SELECT * FROM questions WHERE id = ?').bind(id).first();
      if (!results) {
        return jsonResponse({ error: 'Question not found' }, 404);
      }
      return jsonResponse({ question: results });
    }
  }

  // === 模拟考试 API ===
  if (path === '/api/exams') {
    if (method === 'GET') {
      // 获取一套模拟试卷（40 道题）
      const subject = url.searchParams.get('subject') || '1';
      const { results } = await env.DB.prepare(
        'SELECT * FROM questions WHERE subject = ? ORDER BY RANDOM() LIMIT 40'
      ).bind(subject).all();
      return jsonResponse({ exam: { questions: results || [], duration: 45 * 60 } });
    }
    if (method === 'POST') {
      // 提交考试结果
      const body = await request.json();
      const { answers, score, timeUsed } = body;
      // TODO: 保存到考试记录表
      return jsonResponse({ success: true, score, timeUsed });
    }
  }

  // === 用户相关 API ===
  if (path === '/api/auth/login') {
    if (method === 'POST') {
      const body = await request.json();
      const { phone, password } = body;
      
      // 简单验证（实际应该查数据库 + 密码哈希）
      if (!phone || !password) {
        return jsonResponse({ error: '手机号和密码不能为空' }, 400);
      }

      // TODO: 实际应该查询数据库验证用户
      // 这里返回一个模拟的 token
      const token = 'mock-jwt-token-' + Date.now();
      return jsonResponse({ 
        token, 
        user: { id: 1, phone, name: '学员用户' } 
      });
    }
  }

  if (path === '/api/users/profile') {
    if (method === 'GET') {
      // TODO: 从 token 解析用户 ID，然后查询用户信息
      return jsonResponse({ 
        user: { 
          id: 1, 
          phone: '138****8888', 
          name: '学员用户',
          vip: false,
          progress: {
            totalQuestions: 1070,
            practicedQuestions: 0,
            wrongQuestions: 0,
            mockExams: 0
          }
        } 
      });
    }
  }

  // === VIP 相关 API ===
  if (path === '/api/vip/status') {
    return jsonResponse({ isVip: false, message: '开通 VIP 解锁全部功能' });
  }

  // === 课程相关 API ===
  if (path === '/api/courses') {
    const courses = [
      { id: 1, title: '科目一理论精讲', type: 'video', lessons: 20 },
      { id: 2, title: '科目二场地驾驶', type: 'video', lessons: 15 },
      { id: 3, title: '科目三道路驾驶', type: 'video', lessons: 18 },
      { id: 4, title: '科目四安全文明', type: 'video', lessons: 12 },
    ];
    return jsonResponse({ courses });
  }

  return jsonResponse({ error: 'Not Found' }, 404);
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  });
}
