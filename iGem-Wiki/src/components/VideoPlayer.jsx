import React from 'react'
import ReactPlayer from 'react-player'

export default function VideoPlayer() {
    return (
        <div className='video-wrapper'>
            <ReactPlayer
                url = "/assets/wikivideodraft.mp4"
                playing
                muted
                playsinline
                width="100%"
                height="100%"
                config={{
                    file: { attributes: { preload: 'auto' } }
                }}
            />
        </div>
    )
}

