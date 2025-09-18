'use client';

import React, { useState, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

// Animations
const bounce = keyframes`
  0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0) scale(1); }
  40%, 43% { transform: translate3d(0, -20px, 0) scale(1.1); }
  70% { transform: translate3d(0, -10px, 0) scale(1.05); }
  90% { transform: translate3d(0, -4px, 0) scale(1.02); }
`;

const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

// Desktop container - centers the mobile view
const DesktopContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e1e2e, #2d2d44, #3c3c5a);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

// Mobile viewport container - simulates phone screen
const MobileViewport = styled.div`
  width: 375px;
  height: 667px;
  max-height: 90vh;
  background: #000;
  border-radius: 25px;
  overflow: hidden;
  position: relative;
  box-shadow: 
    0 0 0 8px #1a1a1a,
    0 0 0 12px #333,
    0 20px 40px rgba(0, 0, 0, 0.5);
  border: 2px solid #333;

  @media (max-width: 768px) {
    width: 100vw;
    height: 100vh;
    max-height: 100vh;
    border-radius: 0;
    box-shadow: none;
    border: none;
  }
`;

// Video container - fills mobile viewport
const VideoContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(45deg, #1a1a2e, #16213e, #0f3460);
`;

// Video element - fits mobile viewport
const VideoElement = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0;
`;

// Upload zone - mobile-sized overlay
const UploadZone = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.9);
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${slideUp} 0.5s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }
`;

const UploadContent = styled.div`
  text-align: center;
  color: white;
  padding: 2rem;
  
  .upload-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.8;
  }
  
  .upload-title {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .upload-subtitle {
    font-size: 0.9rem;
    opacity: 0.7;
  }
`;

// Right sidebar - mobile-sized floating buttons
const RightSidebar = styled.div`
  position: absolute;
  right: 0.75rem;
  bottom: 4rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  z-index: 10;
`;

// Baby Oil Bottle Button - styled like J&J bottle
const DiddyButton = styled.button`
  width: 45px;
  height: 60px;
  border: none;
  background: none;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  padding: 0;
  
  &:hover {
    transform: scale(1.1);
    animation: ${pulse} 0.6s ease;
  }

  &:active {
    transform: scale(0.95);
  }

  // Bottle body (yellow)
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 35px;
    height: 45px;
    background: linear-gradient(145deg, #ffd700, #ffed4e, #f9d71c);
    border-radius: 12px 12px 20px 20px;
    box-shadow: 
      inset -2px -2px 4px rgba(0, 0, 0, 0.1),
      inset 2px 2px 4px rgba(255, 255, 255, 0.3),
      0 4px 15px rgba(255, 215, 0, 0.4);
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  // Bottle cap (blue)
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 25px;
    height: 15px;
    background: linear-gradient(145deg, #4a90e2, #357abd);
    border-radius: 8px 8px 4px 4px;
    box-shadow: 
      inset -1px -1px 2px rgba(0, 0, 0, 0.2),
      inset 1px 1px 2px rgba(255, 255, 255, 0.4),
      0 2px 8px rgba(74, 144, 226, 0.4);
    border: 1px solid rgba(0, 0, 0, 0.1);
  }
`;

// Secondary action buttons - mobile-sized
const ActionButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(1.1);
  }
`;

// Bottom info bar - mobile-sized
const BottomInfo = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1rem 0.75rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
  z-index: 5;
`;

const AppTitle = styled.h1`
  font-size: 1.1rem;
  font-weight: 800;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Description = styled.p`
  font-size: 0.8rem;
  opacity: 0.9;
  line-height: 1.3;
`;

// Overlay for "Nice Try Diddy" effect with image
const DiddyOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.9);
  z-index: 20;
  animation: ${slideUp} 0.3s ease;
`;

const DiddyContent = styled.div`
  text-align: center;
  animation: ${bounce} 1.5s ease;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 90%;
  max-height: 90%;
  
  .diddy-image {
    width: 250px;
    height: 250px;
    object-fit: cover;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    margin-bottom: 1rem;
  }
  
  .nice-try {
    color: white;
    font-size: 1.8rem;
    font-weight: 900;
    margin-bottom: 0.5rem;
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.8);
    letter-spacing: -0.02em;
  }
  
  .diddy {
    color: #ffd700;
    font-size: 1.5rem;
    font-weight: 900;
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.8);
    letter-spacing: -0.02em;
  }
`;

// Hidden file input
const HiddenInput = styled.input`
  display: none;
`;

// App info for desktop - shows outside mobile viewport
const DesktopInfo = styled.div`
  position: absolute;
  top: 2rem;
  left: 2rem;
  color: white;
  max-width: 300px;

  @media (max-width: 768px) {
    display: none;
  }

  h2 {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 1rem;
    background: linear-gradient(45deg, #ff4081, #e91e63);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  p {
    opacity: 0.8;
    line-height: 1.5;
    margin-bottom: 1rem;
  }

  ul {
    list-style: none;
    opacity: 0.7;
    
    li {
      margin-bottom: 0.5rem;
      padding-left: 1rem;
      position: relative;
      
      &:before {
        content: "•";
        position: absolute;
        left: 0;
        color: #ff4081;
      }
    }
  }
`;

export default function NiceTryDiddyMVP() {
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      const videoUrl = URL.createObjectURL(file);
      setUploadedVideo(videoUrl);
      setShowOverlay(false);
    }
  };

  const handleNiceTryDiddy = () => {
    setShowOverlay(true);
    
    // Use Web Speech API for AI voice
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance("Nice try, Diddy! Can't stop, won't stop!");
      utterance.rate = 1.2;
      utterance.pitch = 0.8;
      utterance.volume = 0.8;
      
      const voices = speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.name.includes('Male') || 
        voice.name.includes('David') || 
        voice.name.includes('Alex') ||
        voice.name.toLowerCase().includes('male')
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      speechSynthesis.speak(utterance);
    }
    
    setTimeout(() => setShowOverlay(false), 4000);
  };

  return (
    <DesktopContainer>
      <DesktopInfo>
        <h2>🎵 Nice Try Diddy</h2>
        <p>
          The viral way to call out sus behavior! Upload any video and hit the button to add the iconic "Nice Try Diddy" overlay with AI voice.
        </p>
        <ul>
          <li>Upload videos instantly</li>
          <li>AI voice generation</li>
          <li>Share-ready content</li>
          <li>Mobile-optimized design</li>
        </ul>
      </DesktopInfo>

      <MobileViewport>
        <HiddenInput
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleVideoUpload}
        />

        <VideoContainer>
          {!uploadedVideo ? (
            <UploadZone onClick={() => fileInputRef.current?.click()}>
              <UploadContent>
                <div className="upload-icon">📱</div>
                <h2 className="upload-title">Tap to upload</h2>
                <p className="upload-subtitle">Add your video to get started</p>
              </UploadContent>
            </UploadZone>
          ) : (
            <>
              <VideoElement 
                src={uploadedVideo} 
                controls 
                autoPlay 
                muted 
                loop 
                playsInline
              />
              
              {/* Mobile-style right sidebar */}
              <RightSidebar>
                <DiddyButton onClick={handleNiceTryDiddy} title="Nice Try Diddy!">
                  {/* Empty - bottle shape is in CSS */}
                </DiddyButton>
                
                <ActionButton onClick={() => fileInputRef.current?.click()} title="Upload new">
                  📹
                </ActionButton>
                
                <ActionButton onClick={() => {
                  setUploadedVideo(null);
                  setShowOverlay(false);
                }} title="Clear">
                  🗑️
                </ActionButton>
              </RightSidebar>

              {/* Bottom info bar */}
              <BottomInfo>
                <AppTitle>
                  🎵 Nice Try Diddy
                </AppTitle>
                <Description>
                  Tap the button to call out sus behavior!
                </Description>
              </BottomInfo>
            </>
          )}

          {/* Diddy overlay effect with image */}
          {showOverlay && (
            <DiddyOverlay>
              <DiddyContent>
                <img 
                  src="/baby_oil.jpeg" 
                  alt="Nice Try Diddy" 
                  className="diddy-image"
                />
                <div className="nice-try">NICE TRY</div>
                <div className="diddy">DIDDY!</div>
              </DiddyContent>
            </DiddyOverlay>
          )}
        </VideoContainer>
      </MobileViewport>
    </DesktopContainer>
  );
}