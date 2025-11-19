import React, { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
function Zegocloud() {
    const navigate=useNavigate()
    const [value,setValue]=useState('')
    const joinroom=useCallback(()=>{
        navigate(`/room/${value}`)
    },[navigate,value])
  return (
    <>
    <input type="text" placeholder='Enter room id' onChange={(e)=>setValue(e.target.value)}/>
    <button onClick={joinroom}>Join</button>
    </>
  )
}

export default Zegocloud