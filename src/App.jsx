
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Video_room from "./video_room"
import Zegocloud from "./zegocloud"
function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Zegocloud/>}></Route>
      <Route path="/room/:id" element={<Video_room/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
