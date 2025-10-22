import { useMemo } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const Layout = () => {
  const location = useLocation()
  const isHomePage = useMemo(() => location.pathname === '/', [location.pathname])

  return (
    <>
      {!isHomePage && (
        <Link to='/'>
          <img src='#' alt='LOGO' />
        </Link>
      )}
      <Outlet />
    </>
  )
}

export default Layout
