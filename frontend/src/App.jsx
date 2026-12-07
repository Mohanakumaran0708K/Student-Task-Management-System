import { useState } from 'react'
import AppShell from './components/AppShell.jsx'
import QuickAddTaskModal from './components/QuickAddTaskModal.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import StudentsPage from './pages/StudentsPage.jsx'
import TasksPage from './pages/TasksPage.jsx'
import './App.css'

const pages = {
  dashboard: DashboardPage,
  tasks: TasksPage,
  students: StudentsPage,
  settings: SettingsPage,
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false)
  const Page = pages[activePage] ?? DashboardPage

  return (
    <>
      <AppShell activePage={activePage} onNavigate={setActivePage}>
        <Page onQuickAdd={() => setIsQuickAddOpen(true)} onNavigate={setActivePage} />
      </AppShell>
      <QuickAddTaskModal isOpen={isQuickAddOpen} onClose={() => setIsQuickAddOpen(false)} />
    </>
  )
}

export default App
