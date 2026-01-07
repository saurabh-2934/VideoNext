import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {withRouter} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import {BiLike, BiDislike} from 'react-icons/bi'
import {RiMenuAddFill} from 'react-icons/ri'

import Header from '../Header'
import Sidebar from '../Sidebar'
import Failure from '../Failure'
import LightContext from '../../context/LightContext'
import './index.css'

const constStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class VideoItemDetails extends Component {
  static contextType = LightContext

  state = {
    videoList: {},
    status: constStatus.initial,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.getVideo()
  }

  getVideo = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      const updatedList = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        name: data.video_details.channel.name,
        profileImageUrl: data.video_details.channel.profile_image_url,
        subscriberCount: data.video_details.channel.subscriber_count,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }

      this.setState({videoList: updatedList, status: constStatus.success})
    } else {
      this.setState({status: constStatus.failure})
    }
  }

  onClickRetryBtn = () => {
    this.getVideo()
  }

  onClickLike = () => {
    const {videoList} = this.state
    const {updateLikeStatusForSavedVideo} = this.context

    this.setState({isLiked: true, isDisliked: false})
    updateLikeStatusForSavedVideo(videoList.id, true, false)
  }

  onClickDisLike = () => {
    const {videoList} = this.state
    const {updateLikeStatusForSavedVideo} = this.context

    this.setState({isLiked: false, isDisliked: true})
    updateLikeStatusForSavedVideo(videoList.id, false, true)
  }

  renderFailure = () => <Failure onClickRetryBtn={this.onClickRetryBtn} />

  render() {
    return (
      <LightContext.Consumer>
        {value => {
          const {isLightBg, addVideoToSaved, savedVideoIdList} = value
          const {videoList, isLiked, isDisliked} = this.state

          const currentVideo = savedVideoIdList.filter(
            eachData => eachData.id === videoList.id,
          )
          console.log(currentVideo)

          const homeBg = isLightBg ? 'homeDarkBg' : ''
          const titleDark = isLightBg ? 'darkTitle' : ''

          let isLikedClicked = ''
          let isDislikedClicked = ''

          if (currentVideo.length === 0) {
            isLikedClicked = isLiked ? 'btnBgColor' : ''
            isDislikedClicked = isDisliked ? 'btnBgColor' : ''
          } else {
            isLikedClicked = currentVideo[0].isLiked ? 'btnBgColor' : ''
            isDislikedClicked = currentVideo[0].isDisliked ? 'btnBgColor' : ''
          }

          const savePara = currentVideo.length === 0 ? 'Save' : 'Saved'
          const savedIsClicked =
            currentVideo.length !== 0 ? 'btnBgColor' : 'likeBtn'

          const onClickSaved = () => {
            if (currentVideo.length === 0) {
              addVideoToSaved({...videoList, isLiked, isDisliked})
            }
          }

          let newData = ''
          try {
            const date = formatDistanceToNow(new Date(videoList.publishedAt))
            newData = date
          } catch (e) {
            console.log(e.message)
          }

          const renderDescription = () => (
            <div className="descriptionContainer">
              <p className={`title ${titleDark}`}>{videoList.title}</p>
              <div className="viewDataAndLikeContainer">
                <p className="viewData">
                  {videoList.viewCount} views . {newData}
                </p>
                <div className="btnContainer">
                  <button
                    type="button"
                    onClick={this.onClickLike}
                    className={`likeBtn ${isLikedClicked}`}
                  >
                    <BiLike className="btnIcon" />
                    Like
                  </button>
                  <button
                    type="button"
                    onClick={this.onClickDisLike}
                    className={`likeBtn ${isDislikedClicked}`}
                  >
                    <BiDislike className="btnIcon" />
                    Dislike
                  </button>
                  <button
                    type="button"
                    onClick={onClickSaved}
                    className={`likeBtn ${savedIsClicked}`}
                  >
                    <RiMenuAddFill className="btnIcon" />
                    {savePara}
                  </button>
                </div>
              </div>
            </div>
          )

          const renderChannelDetails = () => (
            <div className="channel-description-container">
              <div className="channelContainer">
                <img
                  src={videoList.profileImageUrl}
                  alt="channel icon"
                  className="channelIcon"
                />
                <div>
                  <p className={`channelName ${titleDark}`}>{videoList.name}</p>
                  <p className="subscribers">
                    {videoList.subscriberCount} subscribers
                  </p>
                  <p className={`channelDescription chD1 ${titleDark}`}>
                    {videoList.description}
                  </p>
                </div>
              </div>
              <p className={`channelDescription chD2 ${titleDark}`}>
                {videoList.description}
              </p>
            </div>
          )

          const renderSuccess = () => (
            <div className="video-container">
              <div className="responsive-container">
                <ReactPlayer
                  url={videoList.videoUrl}
                  width="100%"
                  height="200px"
                  className="mobileView"
                />
                <ReactPlayer
                  url={videoList.videoUrl}
                  width="100%"
                  height="629px"
                  className="desktopView"
                />
              </div>
              {renderDescription()}
              {renderChannelDetails()}
            </div>
          )

          const renderGame = () => {
            const {status} = this.state
            switch (status) {
              case constStatus.success:
                return renderSuccess()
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
                <div className={`homeSection ${homeBg}`}>{renderGame()}</div>
              </div>
            </div>
          )
        }}
      </LightContext.Consumer>
    )
  }
}

export default withRouter(VideoItemDetails)
