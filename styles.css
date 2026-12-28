/* =====================================
ROHIT PORTFOLIO - PREMIUM FUTURISTIC
===================================== */

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

:root {
--bg: #050510;
--card: #101024;
--primary: #00f5ff;
--secondary: #8b5cf6;
--text: #ffffff;
--muted: #a0a0b8;
--border: rgba(0,245,255,0.2);
--nav-bg: rgba(12,12,32,0.85);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
  }

html {
scroll-padding-top: 110px;
}

body {
font-family: 'Poppins', sans-serif;
background: var(--bg);
color: var(--text);
overflow-x: hidden;
transition: background 0.4s, color 0.4s;
}

/* SCROLLBAR */

::-webkit-scrollbar {
width: 7px;
}

::-webkit-scrollbar-track {
background: var(--bg);
}

::-webkit-scrollbar-thumb {
background: var(--primary);
border-radius: 20px;
}

/* LOADING SCREEN */

#loader {
position: fixed;
inset: 0;
background: #050510;
display: flex;
justify-content: center;
align-items: center;
flex-direction: column;
z-index: 10000;
transition: opacity 0.5s, visibility 0.5s;
}

#loader h1 {
font-size: 50px;
color: var(--primary);
letter-spacing: 5px;
animation: glow 1.5s infinite alternate;
}

#loader p {
color: var(--muted);
margin-top: 15px;
font-size: 13px;
}

#loader.hide {
opacity: 0;
visibility: hidden;
}

@keyframes glow {
from {
text-shadow: 0 0 5px var(--primary);
}
to {
text-shadow: 0 0 30px var(--primary);
}
}

/* NAVBAR */

.navbar {
position: fixed;
top: 15px;
left: 5%;
width: 90%;
height: 75px;
padding: 0 30px;
display: flex;
align-items: center;
justify-content: space-between;
background: var(--nav-bg);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid var(--border);
border-radius: 18px;
z-index: 9999;
box-shadow: 0 5px 30px rgba(0,245,255,0.08);
}

.logo {
text-decoration: none;
font-size: 27px;
font-weight: 800;
color: var(--primary);
letter-spacing: 2px;
}

.logo span {
color: var(--secondary);
}

.nav-links {
display: flex;
align-items: center;
gap: 25px;
}

.nav-links a {
text-decoration: none;
color: var(--text);
font-size: 13px;
font-weight: 500;
transition: 0.3s;
position: relative;
}

.nav-links a::after {
content: "";
position: absolute;
bottom: -7px;
left: 0;
width: 0;
height: 2px;
background: var(--primary);
transition: 0.3s;
}

.nav-links a:hover::after,
.nav-links a.active::after {
width: 100%;
}

.nav-links a:hover,
.nav-links a.active {
color: var(--primary);
}

.nav-actions {
display: flex;
gap: 15px;
align-items: center;
}

.nav-actions button {
background: transparent;
border: none;
color: var(--primary);
font-size: 20px;
cursor: pointer;
}

.menu-toggle {
display: none;
}

/* HERO SECTION */

.hero {
min-height: 100vh;
display: flex;
justify-content: center;
align-items: center;
text-align: center;
padding: 140px 20px 70px;
position: relative;
overflow: hidden;

background:
    radial-gradient(circle at 50% 45%, #15153b 0%, transparent 60%),
    var(--bg);

}

.hero::before {
content: "";
position: absolute;
width: 350px;
height: 350px;
border: 1px solid rgba(0,245,255,0.12);
border-radius: 50%;
animation: rotate 15s linear infinite;
}

.hero::after {
content: "";
position: absolute;
width: 500px;
height: 500px;
border: 1px solid rgba(139,92,246,0.1);
border-radius: 50%;
animation: rotate 20s linear infinite reverse;
}

@keyframes rotate {
from {
transform: rotate(0deg);
}
to {
transform: rotate(360deg);
}
}

.hero-content {
position: relative;
z-index: 2;
max-width: 850px;
}

.hero-content > p:first-of-type {
color: var(--primary);
letter-spacing: 4px;
font-size: 13px;
margin: 20px 0;
}

.hero h1 {
font-size: clamp(45px, 8vw, 90px);
font-weight: 800;
line-height: 1.2;
}

.hero h1 span {
color: var(--primary);
text-shadow: 0 0 30px rgba(0,245,255,0.45);
}

.hero-description {
max-width: 650px;
margin: 25px auto;
color: var(--muted);
line-height: 1.8;
font-size: 16px;
}

.status {
display: inline-flex;
align-items: center;
gap: 10px;
padding: 10px 18px;
border: 1px solid var(--border);
border-radius: 30px;
font-size: 12px;
color: var(--muted);
}

.status-dot {
width: 8px;
height: 8px;
border-radius: 50%;
background: #00ff88;
box-shadow: 0 0 12px #00ff88;
}

/* BUTTONS */

.hero-buttons {
display: flex;
justify-content: center;
flex-wrap: wrap;
gap: 15px;
margin-top: 30px;
}

.btn {
display: inline-block;
padding: 13px 28px;
background: var(--primary);
color: #000;
text-decoration: none;
font-size: 13px;
font-weight: 700;
border-radius: 30px;
border: 1px solid var(--primary);
transition: 0.3s;
box-shadow: 0 0 20px rgba(0,245,255,0.25);
}

.btn:hover {
transform: translateY(-5px);
box-shadow: 0 0 35px var(--primary);
}

.btn i {
margin-left: 7px;
}

/* SOCIAL LINKS */

.social-links {
display: flex;
justify-content: center;
gap: 20px;
margin: 30px 0;
}

.social-links a {
width: 43px;
height: 43px;
display: flex;
align-items: center;
justify-content: center;
border: 1px solid var(--border);
border-radius: 50%;
color: var(--primary);
text-decoration: none;
transition: 0.3s;
}

.social-links a:hover {
background: var(--primary);
color: #000;
transform: translateY(-5px);
}

.live-clock {
color: var(--muted);
font-size: 13px;
margin-top: 15px;
}

/* COMMON SECTIONS */

section {
padding: 100px 8%;
}

.section-title {
text-align: center;
font-size: clamp(30px, 5vw, 45px);
margin-bottom: 55px;
font-weight: 700;
}

.section-title span {
color: var(--primary);
}

/* ABOUT */

.about {
max-width: 850px;
margin: auto;
text-align: center;
}

.about h3 {
font-size: 24px;
margin-bottom: 20px;
}

.about > p {
color: var(--muted);
line-height: 2;
font-size: 15px;
}

.about-stats {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 20px;
margin: 45px 0;
}

.about-stats div {
padding: 25px 10px;
border: 1px solid var(--border);
background: var(--card);
border-radius: 15px;
}

.about-stats h2 {
color: var(--primary);
font-size: 30px;
}

.about-stats p {
color: var(--muted);
font-size: 12px;
}

/* SKILLS */

.skills-container {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
gap: 22px;
}

.skill-card {
background: var(--card);
border: 1px solid var(--border);
border-radius: 18px;
padding: 35px 20px;
text-align: center;
transition: 0.4s;
}

.skill-card i {
color: var(--primary);
margin-bottom: 18px;
}

.skill-card h3 {
margin-bottom: 10px;
}

.skill-card p {
color: var(--muted);
font-size: 13px;
}

.skill-card:hover {
transform: translateY(-10px);
border-color: var(--primary);
box-shadow: 0 0 25px rgba(0,245,255,0.15);
}

/* PROJECTS & SERVICES */

.projects-container {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
gap: 25px;
}

.project-card {
background: var(--card);
padding: 32px 25px;
border: 1px solid rgba(139,92,246,0.25);
border-radius: 18px;
transition: 0.4s;
}

.project-card > i {
color: var(--primary);
margin-bottom: 20px;
}

.project-card h3 {
color: var(--text);
font-size: 20px;
margin-bottom: 15px;
}

.project-card p {
color: var(--muted);
font-size: 14px;
line-height: 1.8;
margin-bottom: 22px;
}

.project-card:hover {
transform: translateY(-10px);
border-color: var(--primary);
box-shadow: 0 0 30px rgba(139,92,246,0.2);
}

/* CONTACT */

.contact {
text-align: center;
background:
radial-gradient(circle at center, rgba(0,245,255,0.07), transparent 60%);
}

.contact > p {
color: var(--muted);
margin: 20px 0 30px;
}

/* AI CHAT */

.ai-chat {
position: fixed;
right: 25px;
bottom: 25px;
z-index: 9998;
}

.ai-button {
width: 65px;
height: 65px;
border: none;
border-radius: 50%;
background: var(--primary);
color: #000;
font-size: 25px;
cursor: pointer;
box-shadow: 0 0 25px var(--primary);
transition: 0.3s;
}

.ai-button:hover {
transform: scale(1.1);
}

.chat-box {
display: none;
width: 320px;
height: 450px;
background: #101024;
border: 1px solid var(--primary);
border-radius: 18px;
margin-bottom: 15px;
overflow: hidden;
box-shadow: 0 0 30px rgba(0,245,255,0.2);
}

.chat-header {
background: var(--primary);
color: #000;
padding: 17px;
display: flex;
align-items: center;
justify-content: space-between;
font-weight: 700;
}

.chat-header button {
background: transparent;
border: none;
font-size: 19px;
cursor: pointer;
color: #000;
}

.chat-messages {
height: 285px;
padding: 15px;
overflow-y: auto;
color: white;
font-size: 13px;
}

.chat-messages p {
padding: 10px;
margin: 8px 0;
border-radius: 10px;
line-height: 1.6;
}

.chat-input {
display: flex;
gap: 7px;
padding: 10px;
}

.chat-input input {
flex: 1;
min-width: 0;
padding: 12px;
border: none;
outline: none;
border-radius: 8px;
background: #202044;
color: white;
}

.chat-input button {
padding: 12px;
background: var(--primary);
border: none;
border-radius: 8px;
cursor: pointer;
}

.voice-controls {
display: flex;
justify-content: center;
gap: 12px;
padding: 5px;
}

.voice-controls button {
background: #202044;
color: var(--primary);
border: 1px solid var(--border);
border-radius: 8px;
padding: 9px;
font-size: 11px;
cursor: pointer;
}

/* BACK TO TOP */

#backToTop {
position: fixed;
bottom: 30px;
left: 25px;
width: 45px;
height: 45px;
background: var(--primary);
color: #000;
border: none;
border-radius: 50%;
cursor: pointer;
display: none;
z-index: 999;
box-shadow: 0 0 15px var(--primary);
}

#backToTop.show {
display: block;
}

/* FOOTER */

footer {
background: #080817;
border-top: 1px solid var(--border);
text-align: center;
padding: 40px 20px;
}

footer .logo {
margin-bottom: 15px;
}

footer p {
color: var(--muted);
font-size: 12px;
margin: 10px 0;
}

/* LIGHT THEME */

body.light-theme {
--bg: #f4f7ff;
--card: #ffffff;
--text: #15152b;
--muted: #55556d;
--border: rgba(0,100,150,0.2);
--nav-bg: rgba(255,255,255,0.9);
}

body.light-theme .chat-box {
background: #101024;
}

body.light-theme .chat-messages {
color: white;
}

/* MOBILE RESPONSIVE */

@media(max-width: 850px) {

.navbar {
    top: 10px;
    left: 3%;
    width: 94%;
    height: 65px;
    padding: 0 18px;
}

.logo {
    font-size: 23px;
}

.menu-toggle {
    display: block;
}

.nav-links {
    position: absolute;
    top: 75px;
    left: 0;
    width: 100%;
    display: none;
    flex-direction: column;
    gap: 0;
    padding: 12px;
    background: var(--nav-bg);
    backdrop-filter: blur(20px);
    border: 1px solid var(--border);
    border-radius: 15px;
}

.nav-links.show {
    display: flex;
}

.nav-links a {
    width: 100%;
    text-align: center;
    padding: 14px;
}

section {
    padding: 85px 6%;
}

.hero h1 {
    font-size: 48px;
}

.about-stats {
    gap: 10px;
}

.about-stats h2 {
    font-size: 23px;
}

.chat-box {
    width: min(320px, calc(100vw - 35px));
}

}

/* SMALL MOBILE */

@media(max-width: 450px) {

.hero h1 {
    font-size: 40px;
}

.hero-description {
    font-size: 13px;
}

.section-title {
    font-size: 30px;
}

.about-stats {
    grid-template-columns: 1fr;
}

.projects-container {
    grid-template-columns: 1fr;
}

.ai-chat {
    right: 12px;
    bottom: 15px;
}

.ai-button {
    width: 58px;
    height: 58px;
}

}

/* REDUCED MOTION */

@media(prefers-reduced-motion: reduce) {
*,
*::before,
*::after {
scroll-behavior: auto !important;
animation-duration: 0.01ms !important;
transition-duration: 0.01ms !important;
}
}
