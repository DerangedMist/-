import { useState } from 'react'
import AdminPanel from './admin/AdminPanel'
import DemoSite from './components/DemoSite'

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false)
  if (showAdmin) return <AdminPanel onClose={() => setShowAdmin(false)} />
  return <DemoSite onOpenAdmin={() => setShowAdmin(true)} />
}
