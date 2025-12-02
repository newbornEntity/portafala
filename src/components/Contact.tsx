import React from 'react';
import './Contact.css';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="contact">
            <div className="contact-container">
                <h2 className="gyatintouch">Get In Touch</h2>
                <p className="contact-text">
                    Whether you want to collaborate on a project, talk music, or just say hi,
                    my inbox is always open.
                </p>
                <a href="mailto:paramansh12r@gmail.com" className="btn btn-primary contact-btn">
                    Say Hello
                </a>

                <div className="social-links">
                    <a href="https://github.com/newbornEntity" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/newborn-entity-49548a346/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://open.spotify.com/artist/5Vv4aKoyqO2GsM0fnYW8cj?si=2v0eW3n9TaSanbSe0ij88Q" target="_blank" rel="noopener noreferrer">Spotify</a>
                    <a href="https://soundcloud.com/newbornentity" target="_blank" rel="noopener noreferrer">SoundCloud</a>
                    <a href="https://www.instagram.com/newborn.entity/" target="_blank" rel="noopener noreferrer">Instagram</a>
                    
                </div>
            </div>
        </section>
    );
};

export default Contact;
