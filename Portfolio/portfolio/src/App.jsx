export default function App() {
return (
<div className="container">
<nav>
<h2>HIMANSHU</h2>
<div className="links">
<a href="#home">Home</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>
</div>
</nav>


<section id="home" className="section">
<h1>Hello, I'm <span>Himanshu Rojwal</span></h1>
<p>Frontend Developer (JavaScript | React)</p>
</section>


<section id="skills" className="section">
<h2>Skills</h2>
<ul>
<li>HTML</li>
<li>CSS</li>
<li>JavaScript (ES6+)</li>
<li>React</li>
<li>Vite</li>
</ul>
</section>


<section id="projects" className="section">
<h2>Projects</h2>


<div className="project-box">
<h3>Authentication System</h3>
<p>Signup / Login system using React + LocalStorage.</p>
</div>


<div className="project-box">
<h3>Portfolio Website</h3>
<p>Minimal modern portfolio built with React.</p>
</div>


<div className="project-box">
<h3>Todo App</h3>
<p>CRUD Todo App using React Hooks.</p>
</div>
</section>


<section id="contact" className="section">
<h2>Contact</h2>
<p>Email: himanshu321@gmail.com</p>
<p>GitHub: github.com/himancode10</p>
</section>
</div>
);
}