import React, { useState, useContext } from 'react'
import {context} from '../context/context'

const Notifications = () => {
function shownotes() {
    setisshown(true)
}
function hidenotes(){
    setisshown(false)
}
    const notifications = useContext(context)
    const [isshown, setisshown] = useState(false)
  return (
    <div>
        <button onClick={shownotes}>show notifications</button>
{isshown ? <ul>
        <button onClick={hidenotes}>x</button>
    {notifications.map(notif => (<li>{notif}</li>))}
  </ul> : null }
    </div>
  )
}

export default Notifications