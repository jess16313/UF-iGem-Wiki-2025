import React from 'react'
import ReactPlayer from 'react-player'

export default function VideoPlayer() {
    return (
        <div className='video-wrapper'>
            <ReactPlayer
                src = "/assets/wikivideodraft.mp4"
                playing
                muted
                autoPlay
                width="100%"
                height="100%"
            />
        </div>
    )
}

