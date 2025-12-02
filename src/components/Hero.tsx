import React, { useEffect, useState } from 'react';
import './Hero.css';

const roles = [
    "Music Producer",
    "Programmer",
    "Web Developer",
    "Photographer",
    "Student"
];

const Hero: React.FC = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                setText(currentRole.substring(0, text.length - 1));
                setTypingSpeed(50);
            } else {
                setText(currentRole.substring(0, text.length + 1));
                setTypingSpeed(150);
            }

            if (!isDeleting && text === currentRole) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, roleIndex, typingSpeed]);

    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <h1 className="hero-title">Hello, This is <span className="highlight">newborn</span></h1>
                <h2 className="hero-subtitle">
                    I am a <span className="typing-text">{text}</span><span className="cursor">|</span>
                </h2>
                <p className="hero-description">
                    Crafting digital experiences, capturing moments, and creating beats.
                </p>
                <div className="hero-buttons">
                    <a href="#work" className="btn btn-primary">View Work</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
