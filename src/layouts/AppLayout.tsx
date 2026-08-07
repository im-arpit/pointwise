import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'

interface AppLayoutProps {
  children?: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto flex min-h-[70vh] w-full max-w-[1200px] flex-1 px-6 py-12">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </div>
  )
}
