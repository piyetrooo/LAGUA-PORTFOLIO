import { useState } from 'react';
import './App.css';

function App() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '7085e011-3f2c-4720-b4c3-9f02a89e13de',
          subject: 'New message from my portfolio',
          email,
          message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setEmail('');
        setMessage('');
        window.location.href = '/submit.html';
      } else {
        setStatus('Something went wrong. Try again.');
      }
    } catch {
      setStatus('Something went wrong. Try again.');
    }
  };

  return (
    <>
      {/* HEADER SECTION */}
      <header className="header">
        <a href="#" className="logo">
          <span>Leandjay</span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Hobbies</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <i className="fa-solid fa-bars"
        id="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}>
        </i>

        <a href="https://github.com/piyetrooo" target="_blank" rel="noreferrer">
          <button className="visit-btn">Visit Github</button>
        </a>
      </header>

      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <div className="about-container">
          <img src="/jay.jpg" alt="Leandjay" />

          <div className="info-box">
            <div className="text">
              <h3>Hi, I'm</h3>
              <h1>Leandjay</h1>
              <span>2nd Year IT Student</span>
            </div>

            <div className="btn-group">
              <a href="https://www.instagram.com/piyetro._" target="blank" rel="noreferrer">
              <div className="btn">View</div>
              </a>
              <a href="https://www.facebook.com/jayvascript" target="_blank" rel="noreferrer">
                <div className="btn">Contact</div>
              </a>
            </div>

            <div className="socials">
              <i className="fa-brands fa-github"></i>
              <i className="fa-brands fa-facebook"></i>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="experience">
        <h2 className="section-title">Experience</h2>

        <div className="experience-info">
          <div className="grid">

            <div className="grid-card">
              <i className="fa-solid fa-code"></i>
              <span>2nd Year BSIT Student</span>
              <h3>Programming Language that I know:</h3>
              <p>Java, C#, C++</p>
            </div>

            <div className="grid-card">
              <i className="fa-regular fa-file-code"></i>
              <span>Job Experience</span>
              <h3>Job History:</h3>
              <p>Aircon Cleaner, Technician Assistant, Food Vendor</p>
            </div>

            <div className="grid-card">
              <i className="fa-solid fa-laptop"></i>
              <span>Language Mastered</span>
              <h3>Programming Language that I mastered:</h3>
              <p>None</p>
            </div>

            <div className="grid-card">
              <i className="fa-solid fa-list"></i>
              <span>Language Spoken</span>
              <h3>Languages I speak:</h3>
              <p>Tagalog, English</p>
            </div>

          </div>

          <img src="/jay.jpg" alt="Leandjay" />
        </div>
      </section>

      {/* PROJECTS / HOBBIES SECTION */}
      <section id="projects" className="projects">
        <h2 className="section-title">Games I Played</h2>

        <div className="projects-grid">

          <div className="project-card">
            <img src="/banorant.jpg" alt="Valorant" />
            <h3>Valorant</h3>
            <p>Been playing this game since Episode 4 Act 1</p>

            <div className="btn-group">
              <a href="https://playvalorant.com/en-gb/" target="_blank" rel="noreferrer">
                <div className="btn">View</div>
              </a>
            </div>
          </div>

          <div className="project-card">
            <img src="/lol.png" alt="League of Legends" />
            <h3>League Of Legends</h3>
            <p>Been playing this game since runes are buyable</p>

            <div className="btn-group">
              <a href="https://www.leagueoflegends.com/en-ph/" target="_blank" rel="noreferrer">
                <div className="btn">View</div>
              </a>
            </div>
          </div>

          <div className="project-card">
            <img src="/ros.jpg" alt="Rules of Survival" />
            <h3>Rules Of Survival</h3>
            <p>Been playing and spending on this game since Season 0 up until it got deleted</p>

            <div className="btn-group">
              <a href="https://www.neteasegames.com/news/20230612/37000_1000521.html" target="_blank" rel="noreferrer">
                <div className="btn">View</div>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">
       <form className="input-box" onSubmit={handleSubmit}>
       <h2 className="section-title">Contact Me</h2>

    <div className="input">
      <input
        type="email"
        placeholder="example@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <i className="fa-regular fa-envelope"></i>
    </div>

      

    <button type="submit" className="btn">Submit</button>
    {status && <p className="form-status">{status}</p>}
    </form>
    </section>
3
      {/* FOOTER */}
      <footer>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <p className="copyright">© All Rights Reserved</p>
      </footer>
    </>
  );
}

export default App;
