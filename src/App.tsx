import { Routes, Route } from 'react-router'
import { AppShell } from '@/components/layout/AppShell'
import { HomePage } from '@/pages/HomePage'
import { SoundsPage } from '@/pages/SoundsPage'
import { MixPage } from '@/pages/MixPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { LibraryPage } from '@/pages/LibraryPage'
import { AutumnHarvest } from '@/pages/landing/AutumnHarvest'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AutumnHarvest />} />
      <Route
        path="/app"
        element={
          <AppShell>
            <HomePage />
          </AppShell>
        }
      />
      <Route
        path="/app/sounds"
        element={
          <AppShell>
            <SoundsPage />
          </AppShell>
        }
      />
      <Route
        path="/app/mix"
        element={
          <AppShell>
            <MixPage />
          </AppShell>
        }
      />
      <Route
        path="/app/settings"
        element={
          <AppShell>
            <SettingsPage />
          </AppShell>
        }
      />
      <Route
        path="/app/library"
        element={
          <AppShell>
            <LibraryPage />
          </AppShell>
        }
      />
    </Routes>
  )
}
