import React from 'react';
import './About.css';

const About: React.FC = () => {
    return (
        <section id="about" className="about">
            <div className="about-container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            I'm a multi-disciplinary creative based in India. With a passion for both technology and art,
                            I bridge the gap between logic and creativity.
                        </p>
                        <p>
                            As a <strong>Programmer</strong> and <strong>Web Developer</strong>, I build functional and beautiful digital experiences.
                            As a <strong>Music Producer</strong>, I craft soundscapes that tell stories.
                            And as a <strong>Photographer</strong>, I capture moments that last forever.
                        </p>
                        <p>
                            Currently, I'm a student exploring the endless possibilities of the digital world.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
