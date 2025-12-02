import React, { useState } from 'react';
import './Work.css';

const Work: React.FC = () => {
    const [activeTab, setActiveTab] = useState('code');

    return (
        <section id="work" className="work">
            <div className="work-container">
                <h2 className="section-title">My Work</h2>

                <div className="work-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'code' ? 'active' : ''}`}
                        onClick={() => setActiveTab('code')}
                    >
                        Code
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'music' ? 'active' : ''}`}
                        onClick={() => setActiveTab('music')}
                    >
                        Music
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'photo' ? 'active' : ''}`}
                        onClick={() => setActiveTab('photo')}
                    >
                        Photography
                    </button>
                </div>

                <div className="work-grid">
                    {activeTab === 'code' && (
                        <div className="work-category fade-in">
                            <div className="work-item">
                                <h3>Portfolio Website</h3>
                                <p>This website! Built with React, Three.js, and Vite.</p>
                            </div>
                            <div className="work-item">
                                <h3>PennyPincher</h3>
                                <p>An expense tracking app built with Kotlin and Java.</p>
                            </div>
                            {/* Add more code projects */}
                        </div>
                    )}

                    {activeTab === 'music' && (
                        <div className="work-category fade-in">
                            <div className="work-item">
                                <h3>Latest Release</h3>
                                <p>Listen on SoundCloud</p>
                                <iframe
                                    width="100%"
                                    height="300"
                                    scrolling="no"
                                    frameBorder="no"
                                    allow="autoplay"
                                    src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2218199825&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
                                ></iframe>
                                <div
                                    style={{
                                        fontSize: '10px',
                                        color: '#cccccc',
                                        lineBreak: 'anywhere',
                                        wordBreak: 'normal',
                                        overflow: 'hidden',
                                        whiteSpace: 'nowrap',
                                        textOverflow: 'ellipsis',
                                        fontFamily: 'Interstate,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Garuda,Verdana,Tahoma,sans-serif',
                                        fontWeight: '100',
                                    }}
                                >
                                    <a href="https://soundcloud.com/newbornentity" title="newborn entity" target="_blank" style={{ color: '#cccccc', textDecoration: 'none' }}>newborn entity</a> · <a href="https://soundcloud.com/newbornentity/miss-her" title="miss her" target="_blank" style={{ color: '#cccccc', textDecoration: 'none' }}>miss her</a>
                                </div>
                            </div>
                            <div className="work-item">
                                <h3>Follow on Spotify</h3>
                                <p>Get my music on Spotify.</p>
                                <iframe
                                    data-testid="embed-iframe"
                                    style={{ borderRadius: '12px' }}
                                    src="https://open.spotify.com/embed/artist/5Vv4aKoyqO2GsM0fnYW8cj?utm_source=generator&autoplay=0" // Added autoplay=0 to explicitly state no autoplay, as artist embeds generally don't autoplay a specific track. Users will need to click to play.
                                    width="100%"
                                    height="352"
                                    frameBorder="0"
                                    allowFullScreen
                                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </div>
                    )}

                    {activeTab === 'photo' && (
                        <div className="work-category fade-in">
                            <div className="work-item">
                                <h3>Urban Exploration</h3>
                                <p>City lights and night vibes.</p>
                                {/* Image gallery here */}
                            </div>
                            <div className="work-item">
                                <h3>Portraits</h3>
                                <p>Studio and outdoor portraits.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Work;
