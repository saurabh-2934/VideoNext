import {Link} from 'react-router-dom'

import {RiMenuAddFill} from 'react-icons/ri'
import {AiFillHome} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {HiFire} from 'react-icons/hi'

import './index.css'

const SidebarTabs = props => {
  const {eachItem, sideBarListClick, isActive, isLightBg} = props

  const listicon = () => {
    sideBarListClick(eachItem.id)
  }

  const iconColor = isActive ? 'activeColor' : 'notActive'
  const activeParainLight = isActive ? 'tabPara' : 'notTabPara'
  const darkPara = isLightBg ? 'isActivePara' : ''

  let activeList = ''

  if (isActive && isLightBg) {
    activeList = 'darkBg'
  }

  if (isActive && isLightBg === false) {
    activeList = 'activeListbg'
  }

  let icon = ''

  switch (eachItem.iconName) {
    case 'AiFillHome':
      icon = <AiFillHome className={`icon1 ${iconColor}`} />
      break
    case 'HiFire':
      icon = <HiFire className={`icon1 ${iconColor}`} />
      break
    case 'SiYoutubegaming':
      icon = <SiYoutubegaming className={`icon1 ${iconColor}`} />
      break
    case 'RiMenuAddFill':
      icon = <RiMenuAddFill className={`icon1 ${iconColor}`} />
      break
    default:
      icon = ''
  }

  let pathName = ''

  if (eachItem.name === 'Home') {
    pathName = '/'
  } else {
    pathName = `/${eachItem.name.toLowerCase()}`
  }

  const spaceIndex = pathName.indexOf(' ')

  if (spaceIndex !== -1) {
    pathName = pathName.replace(' ', '-')
  }

  return (
    <Link to={pathName} className="navLink">
      <li className={`iconList ${activeList}`} onClick={listicon}>
        {icon}
        <p className={`${activeParainLight} ${darkPara}`}>{eachItem.name}</p>
      </li>
    </Link>
  )
}

export default SidebarTabs
