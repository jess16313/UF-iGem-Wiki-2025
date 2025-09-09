import { useState } from 'react'
import { Link } from "react-router-dom";
import VideoApp from './components/VideoPlayer.jsx'
import Bone from '../src/components/BoneCanvas.jsx';
import Navbar from '../src/components/Navbar.jsx';
import './App.css'

function App() {
  const [count, setCount] = useState(0);

return (
    <div className='body'>
        <Navbar/>
      <div className= 'title-container'>
          <div className='title-text'>
            <h1> Title big ol text </h1>
            <h3> Little text not as big discussing thing over here. A lot of words here so that i can format it correctly once i know what they look liklm eahh so much writing happpenig here right now.  </h3>
          </div><div className='bone-model'>
          <Bone/>
      </div>
      </div>
        <div className='video-container'>
            <VideoApp/>
        </div>
        <div className='horizontal-scroll'>
        {/*    cards go here */}
        </div>
        <div className='connect-container'>
            {/*<Link> Meet the team </Link>*/}
        {/*    scrolling logos from sponsors */}
            <Link to='/' element={<App/>}>Back to the top </Link>
        </div>
    </div>
  )
}

export default App
