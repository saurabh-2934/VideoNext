import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'

import LightContext from './context/LightContext'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import SavedVideos from './components/SavedVideos'
import Gaming from './components/Gaming'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

class App extends Component {
  state = {
    isLightBg: false,
    isBarToggle: false,
    activeTabId: 0,
    savedVideoIdList: [],
  }

  changeBg = () => {
    this.setState(prevState => ({
      isLightBg: !prevState.isLightBg,
    }))
  }

  isBarToggled = () => {
    this.setState(prevState => ({
      isBarToggle: !prevState.isBarToggle,
    }))
  }

  onChangeActiveTab = id => {
    console.log(id)
    this.setState({activeTabId: id})
  }

  addVideoToSaved = videoDetails => {
    this.setState(prevState => ({
      savedVideoIdList: [...prevState.savedVideoIdList, videoDetails],
    }))
  }

  updateLikeStatusForSavedVideo = (videoId, isLiked, isDisliked) => {
    this.setState(prevState => ({
      savedVideoIdList: prevState.savedVideoIdList.map(video =>
        video.id === videoId ? {...video, isLiked, isDisliked} : video,
      ),
    }))
  }

  render() {
    const {isLightBg, isBarToggle, activeTabId, savedVideoIdList} = this.state
    return (
      <>
        <LightContext.Provider
          value={{
            isLightBg,
            isBarToggle,
            activeTabId,
            savedVideoIdList,
            addVideoToSaved: this.addVideoToSaved,
            changeBg: this.changeBg,
            isBarToggled: this.isBarToggled,
            onChangeActiveTab: this.onChangeActiveTab,
            updateLikeStatusForSavedVideo: this.updateLikeStatusForSavedVideo,
          }}
        >
          <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute
              exact
              path="/"
              component={Home}
              data-testid="home"
            />
            <ProtectedRoute
              exact
              path="/trending"
              component={Trending}
              data-testid="trending"
            />
            <ProtectedRoute
              exact
              path="/gaming"
              component={Gaming}
              data-testid="gaming"
            />
            <ProtectedRoute
              exact
              path="/saved-videos"
              component={SavedVideos}
              data-testid="savedVideos"
            />
            <ProtectedRoute
              exact
              path="/videos/:id"
              component={VideoItemDetails}
              data-testid="videoItemDetails"
            />
            <Route path="/not-found" component={NotFound} />
            <Redirect to="not-found" />
          </Switch>
        </LightContext.Provider>
      </>
    )
  }
}

export default App
