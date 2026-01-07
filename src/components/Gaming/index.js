import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import Sidebar from '../Sidebar'
import Failure from '../Failure'
import LightContext from '../../context/LightContext'

import './index.css'

const constStatus = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Gaming extends Component {
  state = {gameList: [], status: constStatus.initial}

  componentDidMount() {
    this.getTrendingData()
  }

  getTrendingData = async () => {
    this.setState({status: constStatus.in_progress})

    const apiUrl = 'https://apis.ccbp.in/videos/gaming'

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok) {
      const {videos} = data
      const updatesData = videos.map(eachData => ({
        id: eachData.id,
        title: eachData.title,
        thumbnailUrl: eachData.thumbnail_url,
        viewCount: eachData.view_count,
      }))
      this.setState({gameList: updatesData, status: constStatus.success})
      console.log(data)
    } else {
      this.setState({status: constStatus.failure})
    }
  }

  onClickRetryBtnGaming = () => this.getTrendingData()

  render() {
    return (
      <>
        <LightContext.Consumer>
          {value => {
            const {isLightBg} = value

            const darkBg = isLightBg ? 'trendingDrkBg' : ''
            const darkTrending = isLightBg ? 'darkBgTrend' : ''
            const heading = isLightBg ? 'TrendingHeading' : ''
            const darkIcon = isLightBg ? 'darkBgIcon' : ''
            const darkPara = isLightBg ? 'darkparas' : ''

            const renderSuccess = () => {
              const {gameList} = this.state
              return (
                <ul className='gamingListContainer'>
                  {gameList.map(videoData => (
                    <Link
                      to={`/videos/${videoData.id}`}
                      key={videoData.id}
                      className='navLinks'
                    >
                      <li key={videoData.id} className='gamingListStyle'>
                        <img
                          src={videoData.thumbnailUrl}
                          alt='video thumbnail'
                          className='trendingImg gameImg'
                        />
                        <div className='videoDetail'>
                          <p className={`gameTitle ${darkPara}`}>
                            {videoData.title}
                          </p>
                          <p className='views'>
                            {videoData.viewCount} Watching Worldwide
                          </p>
                        </div>
                      </li>
                    </Link>
                  ))}
                </ul>
              )
            }

            const renderFailure = () => (
              <Failure onClickRetryBtn={this.onClickRetryBtnGaming} />
            )

            const renderProcessing = () => (
              <div className='products-loader-container' data-testid='loader'>
                <Loader
                  type='ThreeDots'
                  color='#0b69ff'
                  height='50'
                  width='50'
                />
              </div>
            )

            const renderGame = () => {
              const {status} = this.state
              switch (status) {
                case constStatus.success:
                  return renderSuccess()
                case constStatus.in_progress:
                  return renderProcessing()
                case constStatus.failure:
                  return renderFailure()
                default:
                  return null
              }
            }

            return (
              <div>
                <Header />
                <div className='sectionContent'>
                  <Sidebar />
                  <div className={`trendingSection ${darkBg}`}>
                    <div className={`trendingIcon ${darkTrending}`}>
                      <SiYoutubegaming className={`trending ${darkIcon}`} />
                      <h1 className={`trendingHeading ${heading}`}>Gaming</h1>
                    </div>
                    {renderGame()}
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

export default Gaming
