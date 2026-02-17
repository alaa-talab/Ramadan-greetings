import { Routes, Route } from 'react-router-dom'
import SelectionPage from './pages/SelectionPage'
import DesignPage from './pages/DesignPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SelectionPage />} />
      <Route path="/design/:designId" element={<DesignPage />} />
    </Routes>
  )
}
