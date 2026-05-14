import {
  Link,
  useNavigate,
} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const Navbar = () => {
  const navigate = useNavigate()

  const jwtToken =
    Cookies.get('jwt_token')

  const onClickLogout = () => {
    Cookies.remove('jwt_token')

    navigate('/login')
  }

  return (
    <nav className='navbar'>
      <h1 className='logo'>
        Tasty Kitchen
      </h1>

      <ul className='nav-links'>
        <li>
          <Link to='/'>Home</Link>
        </li>

        <li>
          <Link to='/orders'>Orders</Link>
        </li>

        <li>
          <Link to='/dining'>Dining</Link>
        </li>

        <li>
          {jwtToken ? (
            <button
              className='login-btn'
              onClick={onClickLogout}
            >
              Logout
            </button>
          ) : (
            <Link to='/login'>
              <button className='login-btn'>
                Login
              </button>
            </Link>
          )}
        </li>
      </ul>
    </nav>
  )
}

export default Navbar