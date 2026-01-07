import SidebarTabs from '../SidebarTabs'
import LightContext from '../../context/LightContext'
import './index.css'

const tabItem = [
  {
    id: 0,
    name: 'Home',
    iconName: 'AiFillHome',
  },
  {
    id: 1,
    name: 'Trending',
    iconName: 'HiFire',
  },
  {
    id: 2,
    name: 'Gaming',
    iconName: 'SiYoutubegaming',
  },
  {
    id: 3,
    name: 'Saved videos',
    iconName: 'RiMenuAddFill',
  },
]
const Sidebar = () => (
  <LightContext.Consumer>
    {value => {
      const {isLightBg, isBarToggle, activeTabId, onChangeActiveTab} = value

      const sideBarListClick = id => onChangeActiveTab(id)

      const lightBg = isLightBg ? 'darkg' : ''
      const textColor = isLightBg ? 'colorText' : ''
      const isBarToggleClass = isBarToggle
        ? 'isBarToggleClass'
        : 'mobileBarContainer'

      return (
        <>
          <div className={`${isBarToggleClass} ${lightBg}`}>
            <ul className="sideBarList">
              {tabItem.map(eachItem => (
                <SidebarTabs
                  key={eachItem.id}
                  eachItem={eachItem}
                  sideBarListClick={sideBarListClick}
                  isLightBg={isLightBg}
                  isActive={eachItem.id === activeTabId}
                />
              ))}
            </ul>
          </div>
          <div className={`seideBarContainer ${lightBg}`}>
            <div className="leftSlideBar">
              <ul className="sideBarList">
                {tabItem.map(eachItem => (
                  <SidebarTabs
                    key={eachItem.id}
                    eachItem={eachItem}
                    sideBarListClick={sideBarListClick}
                    isLightBg={isLightBg}
                    isActive={eachItem.id === activeTabId}
                  />
                ))}
              </ul>
            </div>
            <div className="contactSection">
              <p className={`contactUs ${textColor}`}>CONTACT US</p>
              <ul className="iconContainer">
                <li>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                    className="icon"
                  />
                </li>
                <li>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                    className="icon"
                  />
                </li>
                <li>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                    className="icon"
                  />
                </li>
              </ul>
              <p className={`para ${textColor}`}>
                Enjoy! Now to see your channels and recommendations!
              </p>
            </div>
          </div>
        </>
      )
    }}
  </LightContext.Consumer>
)

export default Sidebar
