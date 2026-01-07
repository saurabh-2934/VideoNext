import LightContext from '../../context/LightContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import './index.css'

const NotFound = () => (
  <LightContext.Consumer>
    {value => {
      const {isLightBg} = value
      const imgUrl = isLightBg
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

      const imgClass = isLightBg ? 'notFoundImgDark' : 'notFoundImg'
      const darkNotFound = isLightBg ? 'darkNotFound' : ''
      const darknotFoundHeading = isLightBg ? 'darknotFoundHeading' : ''
      return (
        <div>
          <Header />
          <div className="sectionNotFound">
            <Sidebar />
            <div className={`notFoundSection ${darkNotFound}`}>
              <img src={imgUrl} alt="not found" className={imgClass} />
              <h1 className={`headingNotFound ${darknotFoundHeading}`}>
                Page Not Found
              </h1>
              <p className="paraNotFound">
                we are sorry, the page you requested could not be found.
              </p>
            </div>
          </div>
        </div>
      )
    }}
  </LightContext.Consumer>
)

export default NotFound
