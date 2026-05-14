import { useState, useEffect } from 'react'

import { useNavigate } from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

const Login = () => {
  const [isLogin, setIsLogin] = useState(true)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [signupName, setSignupName] =
    useState('')

  const [signupPassword, setSignupPassword] =
    useState('')

  const [error, setError] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    const token = Cookies.get('jwt_token')

    if (token) {
      navigate('/')
    }
  }, [navigate])

  const onSubmitLogin = (e) => {
    e.preventDefault()

    const storedUsername =
      Cookies.get('username')

    const storedPassword =
      Cookies.get('password')

    if (
      username === storedUsername &&
      password === storedPassword
    ) {
      Cookies.set(
        'jwt_token',
        'tasty_kitchen_token',
        {
          expires: 7,
        }
      )

      navigate('/')
    } else {
      setError('Invalid Credentials')
    }
  }

  const onSubmitSignup = (e) => {
    e.preventDefault()

    Cookies.set('username', signupName, {
      expires: 7,
    })

    Cookies.set(
      'password',
      signupPassword,
      {
        expires: 7,
      }
    )

    alert('Signup Successful')

    setIsLogin(true)
  }

  return (
    <div className='login-container'>
      <form
        className='login-form'
        onSubmit={
          isLogin
            ? onSubmitLogin
            : onSubmitSignup
        }
      >
        <h1>
          {isLogin ? 'Login' : 'Signup'}
        </h1>

        {isLogin ? (
          <>
            <input
              type='text'
              placeholder='Username'
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

            <input
              type='password'
              placeholder='Password'
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </>
        ) : (
          <>
            <input
              type='text'
              placeholder='Create Username'
              value={signupName}
              onChange={(e) =>
                setSignupName(
                  e.target.value
                )
              }
            />

            <input
              type='password'
              placeholder='Create Password'
              value={signupPassword}
              onChange={(e) =>
                setSignupPassword(
                  e.target.value
                )
              }
            />
          </>
        )}

        <button type='submit'>
          {isLogin ? 'Login' : 'Signup'}
        </button>

        {error && (
          <p className='error'>{error}</p>
        )}

        <p
          className='toggle-text'
          onClick={() =>
            setIsLogin(!isLogin)
          }
        >
          {isLogin
            ? 'Create New Account? Signup'
            : 'Already Have Account? Login'}
        </p>
      </form>
    </div>
  )
}

export default Login