import React from 'react'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams } from 'react-router-dom';
function Video_room() {
    const {id}=useParams()
    const meeting=(element)=>{
        const appID = 2077255687;
      const serverSecret = "1bf0cc5913a25487385e6e96402d9acf";
      const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, id,  Date.now().toString(),  "jaspreet");
       const zp = ZegoUIKitPrebuilt.create(kitToken)
       zp.joinRoom({
        container:element,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
        },

       })
    }
  return (
    <>
    <div ref={meeting}></div>
    </>
  )
}

export default Video_room