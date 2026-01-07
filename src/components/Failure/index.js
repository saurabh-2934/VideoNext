import LightContext from '../../context/LightContext'

import './index.css'

const Failure = props => {
  const {onClickRetryBtn} = props

  const onClickRetry = () => {
    onClickRetryBtn()
  }

  return (
    <LightContext.Consumer>
      {value => {
        const {isLightBg} = value
        const faliureImg = isLightBg
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        const headingfailure = isLightBg ? 'darkHeading' : ''
        const paraFailure = isLightBg ? 'darkPara' : ''

        return (
          <div className="failureContainer">
            <img src={faliureImg} alt="failure view" className="failureImg" />
            <h1 className={`failureHeading ${headingfailure}`}>
              Oops! Something Went Wrong
            </h1>
            <p className={`failurePara ${paraFailure}`}>
              We are having some trouble to complete your request. Please try
              again.
            </p>
            <button type="button" className="retryBtn" onClick={onClickRetry}>
              Retry
            </button>
          </div>
        )
      }}
    </LightContext.Consumer>
  )
}

export default Failure
