import React from 'react';
import './navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className='navbar-left'>
                <a href='/' className="logo">
                    iGem Wiki Logo
                </a>
            </div>
            <div className='navbar-right'>
                <ul>
                    <li>
                        <a href='/project'>Project</a>
                    </li>
                    <li>
                        <a href="/lab">Lab</a>
                    </li>
                    <li>
                        <a href="/wet-team">Wet Team</a>
                    </li>
                    <li>
                        <a href="/dry-team">Dry Team</a>
                    </li>
                    <li>
                        <a href="/hp">Human Practices</a>
                    </li>
                    <li>
                        <a href="/team">Meet the Team</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
