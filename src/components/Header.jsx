import { NavLink } from 'react-router'

function Header({ title }) {
  const getClassName = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link'

  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>
      <nav className="nav">
        <NavLink to="/" end className={getClassName}>
          홈
        </NavLink>
        <NavLink to="/items" end className={getClassName}>
          매물 목록
        </NavLink>
        <NavLink to="/items/new" className={getClassName}>
          새 메모 등록
        </NavLink>
      </nav>
    </header>
  )
}

export default Header