import React from 'react'

const LightContext = React.createContext({
  savedVideoIdList: [],
  activeTabId: 0,
  isLightBg: true,
  isBarToggle: false,
  changeBg: () => {},
  isBarToggled: () => {},
  saveVideoToggle: () => {},
  onChangeActiveTab: () => {},
  addVideoToSaved: () => {},
  updateLikeStatusForSavedVideo: () => {},
})

export default LightContext
