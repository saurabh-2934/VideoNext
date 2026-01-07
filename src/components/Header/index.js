import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'

import {IoIosMoon} from 'react-icons/io'
import {IoSunnyOutline} from 'react-icons/io5'
import {VscThreeBars} from 'react-icons/vsc'
import {FiLogOut} from 'react-icons/fi'

import LightContext from '../../context/LightContext'

import './index.css'

const Header = props => (
  <LightContext.Consumer>
    {value => {
      const {isLightBg, changeBg, isBarToggled, onChangeActiveTab} = value
      const logoImg = isLightBg
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

      const darkModeBg = isLightBg ? 'darkModeBg' : ''
      const darkModeDV = isLightBg ? 'darkModedb' : ''
      const isLightIcon = isLightBg ? 'lightModeBg' : ''
      const lightBtn = isLightBg ? 'lightBtn' : ''
      const darkBgForLogout = isLightBg ? 'darkBgLogout' : ''
      const desktopDarkView = isLightBg ? 'desktopDarkView' : ''

      const onClickChangeMode = () => {
        changeBg()
      }

      const onClickThreeBar = () => {
        isBarToggled()
      }

      const onClickLogout = () => {
        onChangeActiveTab(0)
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <>
          <div className={`headerContainerMobileView ${darkModeBg}`}>
            <img src={logoImg} alt="website logo" className="logoImg" />
            <div className="smRightContainer">
              {isLightBg ? (
                <button
                  type="button"
                  onClick={onClickChangeMode}
                  className="btnTheme"
                  data-testid="theme"
                >
                  <IoSunnyOutline className={`icons ${isLightIcon}`} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClickChangeMode}
                  className="btnTheme"
                  data-testid="theme"
                >
                  <IoIosMoon className={`icons ${isLightIcon}`} />
                </button>
              )}
              <button
                type="button"
                className="threeBarsbtn"
                onClick={onClickThreeBar}
              >
                <VscThreeBars className={`icons ${isLightIcon}`} />
              </button>
              <Popup
                modal
                trigger={
                  <button type="button" className="threeBarsbtn">
                    <FiLogOut className={`icons ${isLightIcon}`} />
                  </button>
                }
                className="popup-content"
              >
                {close => (
                  <div className={`mobileView ${darkBgForLogout}`}>
                    <div className="logOutPopup">
                      <p className="popupMessage">
                        Are you sure you want to logout?
                      </p>
                    </div>
                    <div className="popupBtnContainer">
                      <button
                        type="button"
                        className="canelBtn"
                        onClick={() => close()}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="coinfirmBtn"
                        onClick={() => {
                          close()
                          onClickLogout()
                        }}
                      >
                        Coinfirm
                      </button>
                    </div>
                  </div>
                )}
              </Popup>
            </div>
          </div>
          <div className={`headerContainerDesktopView ${darkModeDV}`}>
            <img src={logoImg} alt="website logo" className="logoImg" />
            <div className="smRightContainerDesktop">
              {isLightBg ? (
                <button
                  type="button"
                  onClick={onClickChangeMode}
                  className="btnTheme"
                  data-testid="theme"
                >
                  <IoSunnyOutline className={`icons ${isLightIcon}`} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClickChangeMode}
                  className="btnTheme"
                  data-testid="theme"
                >
                  <IoIosMoon className={`icons ${isLightIcon}`} />
                </button>
              )}
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
                className="accImg"
              />
              <Popup
                modal
                trigger={
                  <button type="button" className={`logOutBtn ${lightBtn}`}>
                    Logout
                  </button>
                }
                className="popup-content"
              >
                {close => (
                  <div className={`desktopView ${desktopDarkView}`}>
                    <div className="logOutPopup">
                      <p className="popupMessage">
                        Are you sure you want to logout?
                      </p>
                    </div>
                    <div className="desktiopBtnContainer">
                      <button
                        type="button"
                        className="canelBtn"
                        onClick={() => close()}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="coinfirmBtn"
                        onClick={() => {
                          close()
                          onClickLogout()
                        }}
                      >
                        Coinfirm
                      </button>
                    </div>
                  </div>
                )}
              </Popup>
            </div>
          </div>
        </>
      )
    }}
  </LightContext.Consumer>
)

export default withRouter(Header)
