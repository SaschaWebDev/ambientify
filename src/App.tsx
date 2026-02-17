import { Routes, Route } from 'react-router'
import { AppShell } from '@/components/layout/AppShell'
import { HomePage } from '@/pages/HomePage'
import { LibraryPage } from '@/pages/LibraryPage'
import { SavedMixesPage } from '@/pages/SavedMixesPage'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/saved" element={<SavedMixesPage />} />
      </Routes>
    </AppShell>
  )
}
