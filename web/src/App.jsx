import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Practice from './pages/Practice'
import PracticeDetail from './pages/PracticeDetail'
import Exam from './pages/Exam'
import ExamDetail from './pages/ExamDetail'
import ExamRoom from './pages/ExamRoom'
import WrongQuestions from './pages/WrongQuestions'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Vip from './pages/Vip'
import School from './pages/School'
import Coach from './pages/Coach'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="practice" element={<Practice />} />
          <Route path="practice/:chapterId" element={<PracticeDetail />} />
          <Route path="exam" element={<Exam />} />
          <Route path="exam/detail" element={<ExamDetail />} />
          <Route path="exam/room" element={<ExamRoom />} />
          <Route path="wrong" element={<WrongQuestions />} />
          <Route path="profile" element={<Profile />} />
          <Route path="vip" element={<Vip />} />
          <Route path="school" element={<School />} />
          <Route path="coach" element={<Coach />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
