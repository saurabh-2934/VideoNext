import {Component} from 'react'
// import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import LightContext from '../../context/LightContext'

import './index.css'

class SavedVideos extends Component {
  renderProcessing = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  render() {
    return (
      <>
        <LightContext.Consumer>
          {value => {
            const {isLightBg, savedVideoIdList} = value

            console.log(savedVideoIdList, isLightBg)

            const darkBg = isLightBg ? 'trendingDrkBg' : ''
            const darkTrending = isLightBg ? 'darkBgTrend' : ''
            const heading = isLightBg ? 'TrendingHeading' : ''
            const darkIcon = isLightBg ? 'darkBgIcon' : ''
            const darkHeading = isLightBg ? 'darkHeading' : ''
            const darkPara = isLightBg ? 'darkVideoPara' : ''

            const getDate = publishedAt => {
              try {
                const date = formatDistanceToNow(new Date(publishedAt))
                return date
              } catch (e) {
                return e.message
              }
            }
            const renderFailure = () => (
              <div className="noSavedVideosContainer">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                  alt="no saved videos"
                  className="noVideos"
                />
                <h1 className={`noVideoHeading ${darkHeading}`}>
                  No saved videos found
                </h1>
                <p className={`noVideoPara ${darkPara}`}>
                  You can save your videos while watching them
                </p>
              </div>
            )

            const renderSuccess = () => (
              <>
                <div className={`trendingIcon ${darkTrending}`}>
                  <HiFire className={`trending ${darkIcon}`} />
                  <h1 className={`trendingHeading ${heading}`}>Saved Videos</h1>
                </div>
                <ul className="trendingListContainer">
                  {savedVideoIdList.map(videoData => (
                    <Link
                      to={`/videos/${videoData.id}`}
                      key={videoData.id}
                      className="navlink"
                    >
                      <li key={videoData.id} className="listStyleForSavedVideo">
                        <img
                          src={videoData.thumbnailUrl}
                          alt="video thumbnail"
                          className="trendingImg"
                        />
                        <div className="profile videoDetailContainer">
                          <img
                            src={videoData.profileImageUrl}
                            alt="channel logo"
                            className="profileImageUrl"
                          />
                          <div className="videoDetail">
                            <p className={`noVideoHeading ${darkHeading}`}>
                              {videoData.title}
                            </p>
                            <p className="views">
                              {videoData.name} . {videoData.viewCount} views .{' '}
                              {getDate(videoData.publishedAt)}
                            </p>
                          </div>
                        </div>
                      </li>
                    </Link>
                  ))}
                </ul>
              </>
            )

            const renderSavedVideo = () => {
              const videoListLength = savedVideoIdList.length
              console.log('lenght: ', videoListLength)
              switch (videoListLength) {
                case 0:
                  console.log('fail')
                  return renderFailure()
                default:
                  return renderSuccess()
              }
            }

            return (
              <div>
                <Header />
                <div className="sectionContent">
                  <Sidebar />
                  <div className={`trendingSection ${darkBg}`}>
                    {renderSavedVideo()}
                  </div>
                </div>
              </div>
            )
          }}
        </LightContext.Consumer>
      </>
    )
  }
}

export default SavedVideos
