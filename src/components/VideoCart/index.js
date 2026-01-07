import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'

import LightContext from '../../context/LightContext'
import './index.css'

const VideoCart = props => {
  const {videoData} = props
  return (
    <LightContext.Consumer>
      {value => {
        const {isLightBg} = value

        const darkPara = isLightBg ? 'darkpara' : ''
        const date = formatDistanceToNow(new Date(videoData.publishedAt))

        return (
          <Link to={`/videos/${videoData.id}`} className="navLink videoList">
            <li>
              <img
                src={videoData.thumbnailUrl}
                alt="video thumbnail"
                className="thumbnailUrl"
              />
              <div className="videoDetailContainer">
                <img
                  src={videoData.channel.profileImageUrl}
                  alt="channel logo"
                  className="profileImageUrl"
                />
                <div className="videoDetail">
                  <p className={`title ${darkPara}`}>{videoData.title}</p>
                  <p className="channelName">{videoData.channel.name}</p>
                  <p className="views">
                    {videoData.viewCount} views . {date}
                  </p>
                </div>
              </div>
            </li>
          </Link>
        )
      }}
    </LightContext.Consumer>
  )
}

export default VideoCart
