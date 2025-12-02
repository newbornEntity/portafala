import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <p>&copy; {new Date().getFullYear()} newborn. All rights reserved.</p>
            <p className="footer-small">Built with React & Three.js</p>
        </footer>
    );
};

export default Footer;
