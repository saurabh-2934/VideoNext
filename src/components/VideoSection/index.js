import VideoCart from '../VideoCart'
import './index.css'

const VideoSection = props => {
  const {videosList} = props

  return (
    <ul className="videoSectionContainer">
      {videosList.map(eachData => (
        <VideoCart key={eachData.id} videoData={eachData} />
      ))}
    </ul>
  )
}

export default VideoSection
