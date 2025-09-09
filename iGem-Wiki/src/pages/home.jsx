import { React, StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
import * as THREE from 'three';
import { BrowserRouter, Routes, Route, Router } from 'react-router-dom'
import logo from '../../public/assets/uf-wiki-logo-2.png'
import './default.css';


function Home() {

    return(
        <>
            <div className= 'title-holder'>
                <h1>UFLORIDA iGEM</h1>
            </div>
        <div className='video-container'>
           <video className='wet-team-video' autoPlay muted loop>
               <source src='../../public/assets/uf-wiki-vid0001-0200.mkv' type='video/mkv'/>
           </video>
        </div>
            <div className= 'project-summary'>
                <img src={logo} alt="logo"/>
            </div>
        </>
    )
}

export default Home;
