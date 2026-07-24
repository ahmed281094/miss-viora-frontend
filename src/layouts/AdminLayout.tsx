import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, Home, Box, Layers, ClipboardList, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/auth'

export function AdminLayout() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const admin = useAuthStore((s) => s.admin)
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  // Close sidebar on Escape
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  // Prevent body scroll while sidebar is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const navItems = [
    {
      to: '/admin/dashboard',
      label: 'Dashboard',
      icon: <Home size={18} />,
    },
    {
      to: '/admin/products',
      label: 'Products',
      icon: <Box size={18} />,
    },
    {
      to: '/admin/categories',
      label: 'Categories',
      icon: <Layers size={18} />,
    },
    {
      to: '/admin/orders',
      label: 'Orders',
      icon: <ClipboardList size={18} />,
    },
  ]

  return (
    <div className="flex min-h-screen min-w-0 bg-slate-100 dark:bg-slate-900 overflow-x-hidden">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-800 text-slate-100 transform transition-transform duration-200 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-5 text-xl font-bold border-b border-slate-700">
          Admin
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded px-3 py-2 hover:bg-slate-700 ${
                  isActive ? 'bg-slate-700' : ''
                }`
              }
            >
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}

          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 rounded px-3 py-2 text-left hover:bg-slate-700"
          >
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </nav>
      </aside>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Content */}
      <div className="flex-1 min-h-screen min-w-0 md:pl-64 overflow-x-hidden">
        {/* Header */}
        <header className="flex h-16 min-w-0 items-center justify-between border-b border-slate-200 bg-white px-3 sm:px-4 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="rounded p-2 md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              <Menu
                size={20}
                className="text-slate-700 dark:text-slate-200"
              />
            </button>

            <h1 className="truncate text-base font-semibold sm:text-lg">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden max-w-[140px] truncate text-sm text-slate-700 dark:text-slate-200 sm:block">
              {admin?.username ?? 'Admin'}
            </span>

            <button
              onClick={handleLogout}
              className="text-sm text-red-600 dark:text-red-400"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="min-w-0 overflow-x-hidden p-3 sm:p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout