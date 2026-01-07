import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import LightContext from '../../context/LightContext'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', showSubmitError: false, errorMsg: ''}

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  onLoginForm = async event => {
    event.preventDefault()

    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'

    const userDetails = {username, password}

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (response.ok === true) {
        this.onSubmitSuccess(data.jwt_token)
      } else {
        this.onSubmitFailure(data.error_msg)
      }
    } catch (e) {
      console.log(e)
    }
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    console.log(event.target.value)
    this.setState({password: event.target.value})
  }

  togglePasswordVisibility = () => {
    const passwordField = document.getElementById('password')
    const showPasswordCheckbox = document.getElementById('showPassword')

    if (showPasswordCheckbox.checked) {
      passwordField.type = 'text' // Change type to text to show password
    } else {
      passwordField.type = 'password' // Change type back to password to hide it
    }
  }

  render() {
    const {showSubmitError, errorMsg} = this.state

    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to='/' />
    }

    return (
      <LightContext.Consumer>
        {value => {
          const {isLightBg} = value

          console.log(`Login ${isLightBg}`)

          const darkMode = isLightBg ? 'darkModeOn' : ''
          const darkModeLogin = isLightBg ? 'darkModeLogin' : ''
          const darkModeInput = isLightBg ? 'darkInput' : ''
          const darkModeLabel = isLightBg ? 'darkLabel' : ''
          const darkModeShow = isLightBg ? 'darkLabelShow' : 'showPassword'
          const loginImg = isLightBg
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <div className={`loginMainContainer ${darkMode}`}>
              <div className={`loginContainer ${darkModeLogin}`}>
                <img
                  src={loginImg}
                  alt='nxt watch logo'
                  className='loginLogo'
                />
                <form className='formContainer' onSubmit={this.onLoginForm}>
                  <div className='showPasswordContainer'>
                    <label
                      htmlFor='username'
                      className={`label ${darkModeLabel}`}
                    >
                      USERNAME
                    </label>
                    <input
                      type='text'
                      id='username'
                      placeholder='Username'
                      className={`inputs ${darkModeInput}`}
                      onChange={this.onChangeUsername}
                    />
                  </div>
                  <div className='showPasswordContainer'>
                    <label
                      htmlFor='password'
                      className={`label ${darkModeLabel}`}
                    >
                      PASSWORD
                    </label>
                    <input
                      type='password'
                      id='password'
                      placeholder='Password'
                      className={`inputs ${darkModeInput}`}
                      onChange={this.onChangePassword}
                    />
                  </div>
                  <div className='showPasswordContainer2'>
                    <input
                      type='checkbox'
                      id='showPassword'
                      onClick={this.togglePasswordVisibility}
                    />
                    <label htmlFor='showPassword' className={darkModeShow}>
                      Show Password
                    </label>
                  </div>
                  <button type='submit' className='loginBtn'>
                    Login
                  </button>
                </form>
                {showSubmitError && <p className='errorMsg'>*{errorMsg}</p>}
              </div>
            </div>
          )
        }}
      </LightContext.Consumer>
    )
  }
}

export default Login
