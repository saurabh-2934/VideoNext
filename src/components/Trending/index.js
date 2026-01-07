import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'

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

class Trending extends Component {
  state = {trendingList: [], status: constStatus.initial}

  componentDidMount() {
    this.getTrendingData()
  }

  getTrendingData = async () => {
    this.setState({status: constStatus.in_progress})
    const apiUrl = 'https://apis.ccbp.in/videos/trending'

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
        channel: {
          name: eachData.channel.name,
          profileImageUrl: eachData.channel.profile_image_url,
        },
        viewCount: eachData.view_count,
        publishedAt: eachData.published_at,
      }))
      this.setState({trendingList: updatesData, status: constStatus.success})
    } else {
      this.setState({status: constStatus.failure})
    }
  }

  onClickRetryBtnTrend = () => this.getTrendingData()

  renderFailure = () => <Failure onClickRetryBtn={this.onClickRetryBtnTrend} />

  renderProcessing = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  render() {
    return (
      <>
        <LightContext.Consumer>
          {value => {
            const {isLightBg} = value
            const darkBg = isLightBg ? 'trendingDrkBg' : ''
            const darkPara = isLightBg ? 'darkparas' : ''
            const darkTrending = isLightBg ? 'darkBgTrend' : ''
            const heading = isLightBg ? 'TrendingHeading' : ''
            const darkIcon = isLightBg ? 'darkBgIcon' : ''

            const renderSuccess = () => {
              const {trendingList} = this.state

              return (
                <ul className="trendingListContainer">
                  {trendingList.map(videoData => (
                    <Link
                      to={`/videos/${videoData.id}`}
                      key={videoData.id}
                      className="navLink"
                    >
                      <li key={videoData.id} className="listStyleForVideo">
                        <img
                          src={videoData.thumbnailUrl}
                          alt="video thumbnail"
                          className="trendingImg"
                        />
                        <div className="profile videoDetailContainer">
                          <img
                            src={videoData.channel.profileImageUrl}
                            alt="channel logo"
                            className="profileImageUrl"
                          />
                          <div className="videoDetail">
                            <p className={`trendingTitle ${darkPara}`}>
                              {videoData.title}
                            </p>
                            <p className="channelName">
                              {videoData.channel.name}
                            </p>
                            <p className="views">
                              {videoData.viewCount} views .{' '}
                              {videoData.publishedAt}
                            </p>
                          </div>
                        </div>
                      </li>
                    </Link>
                  ))}
                </ul>
              )
            }

            const renderTrends = () => {
              const {status} = this.state
              switch (status) {
                case constStatus.success:
                  return renderSuccess()
                case constStatus.in_progress:
                  return this.renderProcessing()
                case constStatus.failure:
                  return this.renderFailure()
                default:
                  return null
              }
            }

            return (
              <div>
                <Header />
                <div className="sectionContent">
                  <Sidebar />
                  <div className={`trendingSection ${darkBg}`}>
                    <div className={`trendingIcon ${darkTrending}`}>
                      <HiFire className={`trending ${darkIcon}`} />
                      <h1 className={`trendingHeading ${heading}`}>Trending</h1>
                    </div>
                    {renderTrends()}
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

export default Trending
