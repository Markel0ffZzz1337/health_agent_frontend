import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './contexts/UserContext'
import ChatPage from './pages/ChatPage'
import RecordsPage from './pages/RecordsPage'
import Sidebar from './components/layout/Sidebar'

function App() {
  return (
    <UserProvider>
      <div className="flex h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans antialiased">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="/records" element={<RecordsPage />} />
          </Routes>
        </div>
      </div>
    </UserProvider>
  )
}

export default App
