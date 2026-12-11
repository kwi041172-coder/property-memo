import { Outlet } from 'react-router'
import Header from './Header.jsx'

function Layout() {
  return (
    <div className="app">
      <Header title="매물 메모" />
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout