import './App.css'
import profilePhoto from './assets/profile.jpg'

const skillGroups = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Node.js', 'REST APIs','Vite'] },
  {title: 'Database', items: ['MongoDB', 'mySql']},
  { title: 'Programming', items: ['Python', 'C++', 'C','Java'] },
  {title: "Tools", items: ['Git', 'GitHub', 'VSCode', 'Postman']},
]

function ResumeSection({ number, title, children, className = '' }) {
  return (
    <section className={`resume-section ${className}`}>
      <div className="resume-section-title">
        <span>{number}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

function App() {
  return (
    <div className="site-shell resume-shell">
      <main className="resume-page">
        <header className="resume-header">
          <div className="resume-identity">
            <div className="resume-avatar">
              <img src={profilePhoto} alt="Adarsh Singh" />
              <i aria-hidden="true" />
            </div>
            <div>
              <p className="resume-kicker">STUDENT DEVELOPER</p>
              <h1>Adarsh Singh</h1>
              <p className="resume-role">BCA Graduate · Full-Stack Developer</p>
              <p className="resume-summary">
                I build useful web experiences and grow my skills through hands-on projects.
              </p>
            </div>
          </div>

          <div className="resume-contacts">
            <a href="tel:+918577868043"><span>☎</span> +91 85778 68043</a>
            <a href="email:adarshsingh929@email.com"><span>✉</span> adarshsingh929@email.com</a>
            <a href="#contact"><span>✉</span> Get in touch</a>
            <p><span>⌖</span> India ·)</p>
          </div>
        </header>

        <div className="resume-columns">
          <div className="resume-column">
            <ResumeSection number="01" title="Objective">
              <p className="resume-copy">
                To begin my career in software development, contribute to meaningful
                products, and keep growing as a thoughtful and dependable developer.
              </p>
            </ResumeSection>

            <ResumeSection number="02" title="Education">
              <article className="resume-entry">
                <span className="resume-entry-mark">BCA</span>
                <div>
                  <h3>Bachelor of Computer Applications</h3>
                  <p>Graduate</p>
                  <small>Computer science and software development</small>
                </div>
              </article>
            </ResumeSection>

            <ResumeSection number="03" title="Featured Projects" className="resume-project-section">
              <article className="resume-entry project-entry">
                <span className="resume-entry-mark">01</span>
                <div>
                  <h3>Tomato — Food Delivery App</h3>
                  <p>
                    A full-stack food delivery project focused on making meal
                    discovery and ordering straightforward.
                  </p>
                  <ul className="resume-bullets">
                    <li>Browse food and menu items</li>
                    <li>Add selections and manage a cart</li>
                    <li>Responsive ordering experience</li>
                  </ul>
                  <div className="resume-tags">
                    <span>React</span><span>Node.js</span><span>MongoDB</span>
                  </div>
                </div>
              </article>

              <article className="resume-entry project-entry">
                <span className="resume-entry-mark">02</span>
                <div>
                  <h3>SupportMind AI</h3>
                  <p>
                    An AI-powered customer support assistant designed to help users
                    get quick answers and improve the support experience.
                  </p>
                  <ul className="resume-bullets">
                    <li>AI-assisted answers to common questions</li>
                    <li>Clear, conversational support interface</li>
                    <li>Fast access to helpful support information</li>
                  </ul>
                  <div className="resume-tags">
                    <span>React</span><span>Node.js</span><span>AI API</span><span>Python</span><span>MongoDB</span>
                  </div>
                </div>
              </article>
            </ResumeSection>
          </div>

          <div className="resume-column">
            <ResumeSection number="04" title="Technical Skills">
              <div className="resume-skills">
                {skillGroups.map((group) => (
                  <div className="resume-skill-group" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                  </div>
                ))}
              </div>
            </ResumeSection>

            <ResumeSection number="05" title="Interests">
              <div className="resume-interests">
                <span>Machine Learning</span>
                <span>Web3</span>
                <span>Backend Development</span>
                <span>Building Products</span>
              </div>
            </ResumeSection>

            <ResumeSection number="06" title="What I’m Learning">
              <div className="resume-learning">
                <p>Growing my experience with modern web development through project work.</p>
                <div><span>01</span> Frontend and responsive design</div>
                <div><span>02</span> APIs and server-side development</div>
                <div><span>03</span> Data modeling with MongoDB</div>
              </div>
            </ResumeSection>

            <ResumeSection number="07" title="Contact" className="resume-contact-section">
              <div className="resume-contact" id="contact">
                <p>Open to internships, entry-level roles, and collaboration.</p>
                <a href="tel:+918577868043">+91 85778 68043 <span>↗</span></a>
              </div>
            </ResumeSection>
          </div>
        </div>

        <footer className="resume-footer">
          <span>Adarsh Singh · Portfolio</span>
          <a href="#contact">Let’s connect ↗</a>
        </footer>
      </main>
    </div>
  )
}

export default App
