import { create } from 'zustand'

export const useStore = create((set) => ({
  // 用户状态
  user: null,
  token: null,
  
  // 登录
  login: (user, token) => set({ user, token }),
  
  // 登出
  logout: () => set({ user: null, token: null }),
  
  // 学习进度
  progress: {
    totalQuestions: 0,
    correctCount: 0,
    wrongCount: 0,
    mockExams: []
  },
  
  // 更新进度
  updateProgress: (result) => set((state) => ({
    progress: {
      ...state.progress,
      totalQuestions: state.progress.totalQuestions + 1,
      correctCount: result.isCorrect ? state.progress.correctCount + 1 : state.progress.correctCount,
      wrongCount: result.isCorrect ? state.progress.wrongCount : state.progress.wrongCount + 1
    }
  })),

  // 错题本
  wrongQuestions: [],
  addWrongQuestion: (question) => set((state) => ({
    wrongQuestions: [...state.wrongQuestions, { ...question, timestamp: new Date().toISOString() }]
  }))
}))
