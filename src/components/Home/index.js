import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import {MdClose, MdSearch} from 'react-icons/md'

import Header from '../Header'
import Sidebar from '../Sidebar'
import VideoSection from '../VideoSection'
import Failure from '../Failure'
import LightContext from '../../context/LightContext'
import './index.css'

const constStatus = {
  initial: 'INITIAL',
  in_progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    isCloseClicked: false,
    searchInput: '',
    videosList: [],
    status: constStatus.initial,
    isListEmpty: false,
  }

  componentDidMount() {
    this.getAllData()
  }

  getAllData = async () => {
    const {searchInput} = this.state
    this.setState({status: constStatus.in_progress})
    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const {videos} = data
      const updatedData = videos.map(eachData => ({
        channel: {
          name: eachData.channel.name,
          profileImageUrl: eachData.channel.profile_image_url,
        },
        id: eachData.id,
        publishedAt: eachData.published_at,
        thumbnailUrl: eachData.thumbnail_url,
        title: eachData.title,
        viewCount: eachData.view_count,
      }))
      if (updatedData.length === 0) {
        this.setState({isListEmpty: true})
      } else {
        this.setState({
          videosList: updatedData,
          status: constStatus.success,
          isListEmpty: false,
        })
      }
    } else {
      this.setState({status: constStatus.failure})
    }
  }

  onClickSearh = () => {
    this.getAllData()
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickClose = () => {
    this.setState({isCloseClicked: true})
  }

  renderContent = () => {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }

    return (
      <LightContext.Consumer>
        {value => {
          const {isLightBg} = value
          const homeBg = isLightBg ? 'homeDarkBg' : ''
          const inputClass = isLightBg ? 'darkInput' : ''

          const {isCloseClicked, isListEmpty} = this.state
          const bannerClass = isCloseClicked ? 'bannerDisplay' : ''
          const btnDark = isLightBg ? 'darkBtn' : ''
          const inputDarkBg = isLightBg ? 'inputCont' : ''

          return (
            <>
              <Header />
              <div className="mainSection">
                <Sidebar />
                <div className={`homeSection ${homeBg}`}>
                  <div
                    className={`bannerContainer ${bannerClass}`}
                    data-testid="banner"
                  >
                    <div className="bannerMainItemContainer">
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="website logo"
                        className="bannerImg"
                      />
                      <p className="bannerPara">
                        Buy Nxt Watch Premium prepaid plans with UPI
                      </p>
                      <button type="button" className="getBtn">
                        GET IT NOW
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={this.onClickClose}
                      data-testid="close"
                      className="btnClose"
                    >
                      <MdClose className="closeBtn" />
                    </button>
                  </div>
                  <div className="contentSection">
                    <div className={`inputContainer ${inputDarkBg}`}>
                      <input
                        type="search"
                        placeholder="Search"
                        onChange={this.onChangeSearchInput}
                        className={`inputSearch ${inputClass}`}
                      />
                      <button
                        type="button"
                        onClick={this.onClickSearh}
                        className={`searchBtn ${btnDark}`}
                        data-testid="searchButton"
                      >
                        <MdSearch />
                      </button>
                    </div>
                    {isListEmpty && (
                      <div className="failureContainer">
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                          alt="no videos"
                          className="failureImg"
                        />
                        <h1 className="failureHeading">
                          No Search results found
                        </h1>
                        <p className="failurePara">
                          Try different Key words or remove search filter
                        </p>
                        <button
                          type="button"
                          className="retryBtn"
                          onClick={this.onClickSearh}
                        >
                          Retry
                        </button>
                      </div>
                    )}
                    {this.renderHome()}
                  </div>
                </div>
              </div>
            </>
          )
        }}
      </LightContext.Consumer>
    )
  }

  renderProcessing = () => (
    <div className="products-loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderSuccess = () => {
    const {videosList} = this.state
    return <VideoSection videosList={videosList} />
  }

  onClickRetryHome = () => {
    this.getAllData()
  }

  renderFailure = () => <Failure onClickRetryBtn={this.onClickRetryHome} />

  renderHome = () => {
    const {status} = this.state
    switch (status) {
      case constStatus.success:
        return this.renderSuccess()
      case constStatus.in_progress:
        return this.renderProcessing()
      case constStatus.failure:
        return this.renderFailure()
      default:
        return null
    }
  }

  render() {
    return this.renderContent()
  }
}

export default Home
