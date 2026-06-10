import { motion } from 'framer-motion';
import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { BsMoonFill, BsSunFill } from 'react-icons/bs';
import { FaEnvelope, FaGithub, FaLinkedin, FaTelegramPlane } from 'react-icons/fa';
import { content } from './data/content';
import './App.scss';

type Theme = 'dark' | 'light';
type FilterCategory = 'All' | 'Frontend' | 'Backend' | 'Full Stack' | 'AI';

type FormState = {
    name: string;
    email: string;
    message: string;
};

const initialForm: FormState = {
    name: '',
    email: '',
    message: '',
};

function App() {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window === 'undefined') return 'dark';
        return (window.localStorage.getItem('theme') as Theme) || 'dark';
    });
    const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
    const [formData, setFormData] = useState<FormState>(initialForm);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        window.localStorage.setItem('theme', theme);
    }, [theme]);

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') return content.projects;
        return content.projects.filter((project) => project.category === activeFilter);
    }, [activeFilter]);

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus('loading');

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Request failed');
            }

            setStatus('success');
            setFormData(initialForm);
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <div className="app-shell">
            <header className="topbar">
                <a href="#hero" className="brand">
                    <span className="brand__mark">E</span>
                    <span>Emir.dev</span>
                </a>
                <nav className="nav-links">
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#experience">Experience</a>
                    <a href="#contact">Contact</a>
                </nav>
                <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                    {theme === 'dark' ? <BsSunFill /> : <BsMoonFill />}
                </button>
            </header>

            <main>
                <section id="hero" className="hero section-grid">
                    <motion.div className="hero__content" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                        <p className="eyebrow">Available for freelance and product work</p>
                        <h1>
                            Hi, I’m <span>{content.hero.name}</span>
                        </h1>
                        <h2>{content.hero.role}</h2>
                        <p className="hero__summary">{content.hero.summary}</p>
                        <div className="hero__badges">
                            <span>React</span>
                            <span>FastAPI</span>
                            <span>PostgreSQL</span>
                        </div>
                        <div className="hero__actions">
                            <a href="#contact" className="button button--primary">Связаться</a>
                            <a href="/Emir_Ibragimov_CV.pdf" className="button button--secondary" download>
                                Скачать CV
                            </a>
                        </div>
                        <div className="social-row">
                            {content.socials.map((social) => (
                                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                                    {social.icon === 'github' && <FaGithub />}
                                    {social.icon === 'telegram' && <FaTelegramPlane />}
                                    {social.icon === 'linkedin' && <FaLinkedin />}
                                    {social.icon === 'email' && <FaEnvelope />}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div className="hero__visual" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                        <div className="hero__card">
                            <img src={content.hero.image} alt={content.hero.name} />
                        </div>
                    </motion.div>
                </section>

                <section id="about" className="section-block">
                    <div className="section-heading">
                        <p className="eyebrow">About me</p>
                        <h3>Crafting modern digital experiences</h3>
                    </div>
                    <div className="about-grid">
                        <div className="glass-card">
                            <p>{content.about.intro}</p>
                        </div>
                        <div className="glass-card">
                            <h4>Experience</h4>
                            <p>{content.about.experience}</p>
                            <h4>Stack</h4>
                            <p>{content.about.stack}</p>
                        </div>
                    </div>
                </section>

                <section id="skills" className="section-block">
                    <div className="section-heading">
                        <p className="eyebrow">Skills</p>
                        <h3>Core stack and practical expertise</h3>
                    </div>
                    <div className="skills-grid">
                        {content.skills.map((skill, index) => (
                            <motion.article className="skill-card glass-card" key={skill.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
                                <div className="skill-card__header">
                                    <h4>{skill.title}</h4>
                                    <span>{skill.percent}%</span>
                                </div>
                                <div className="progress-bar">
                                    <span style={{ width: `${skill.percent}%` }} />
                                </div>
                                <p>{skill.description}</p>
                            </motion.article>
                        ))}
                    </div>
                </section>

                <section id="projects" className="section-block">
                    <div className="section-heading">
                        <p className="eyebrow">Projects</p>
                        <h3>Selected work across web, backend, and AI</h3>
                    </div>
                    <div className="filters">
                        {(['All', 'Frontend', 'Backend', 'Full Stack', 'AI'] as FilterCategory[]).map((filter) => (
                            <button key={filter} className={`filter-chip ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)}>
                                {filter}
                            </button>
                        ))}
                    </div>
                    <div className="projects-grid">
                        {filteredProjects.map((project, index) => (
                            <motion.article className="project-card glass-card" key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                                <img src={project.image} alt={project.title} />
                                <div className="project-card__body">
                                    <div className="project-card__topline">
                                        <h4>{project.title}</h4>
                                        <span>{project.category}</span>
                                    </div>
                                    <p>{project.description}</p>
                                    <div className="tags">
                                        {project.tech.map((tech) => (
                                            <span key={tech}>{tech}</span>
                                        ))}
                                    </div>
                                    <div className="project-links">
                                        <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
                                        <a href={project.demo} target="_blank" rel="noreferrer">Demo</a>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </section>

                <section id="experience" className="section-block">
                    <div className="section-heading">
                        <p className="eyebrow">Experience</p>
                        <h3>Timeline of growth and delivery</h3>
                    </div>
                    <div className="timeline">
                        {content.experience.map((item, index) => (
                            <motion.article className="timeline-item glass-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
                                <div className="timeline-item__dot" />
                                <div>
                                    <div className="timeline-item__header">
                                        <h4>{item.title}</h4>
                                        <span>{item.period}</span>
                                    </div>
                                    <p>{item.description}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </section>

                <section id="services" className="section-block">
                    <div className="section-heading">
                        <p className="eyebrow">Services</p>
                        <h3>Solutions for startups, brands, and modern products</h3>
                    </div>
                    <div className="services-grid">
                        {content.services.map((service) => (
                            <article key={service.title} className="glass-card service-card">
                                <h4>{service.title}</h4>
                                <p>{service.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="contact" className="section-block contact-section">
                    <div className="section-heading">
                        <p className="eyebrow">Contact</p>
                        <h3>Let’s build something memorable</h3>
                    </div>
                    <div className="contact-grid">
                        <div className="glass-card contact-card">
                            <p>Interested in a project or collaboration? Send a note and I’ll get back to you soon.</p>
                            <a href="mailto:emir@example.com">emir@example.com</a>
                        </div>
                        <form className="glass-card contact-form" onSubmit={handleSubmit}>
                            <label>
                                <span>Name</span>
                                <input name="name" value={formData.name} onChange={handleChange} required />
                            </label>
                            <label>
                                <span>Email</span>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                            </label>
                            <label>
                                <span>Message</span>
                                <textarea name="message" rows={5} value={formData.message} onChange={handleChange} required />
                            </label>
                            <button className="button button--primary" type="submit" disabled={status === 'loading'}>
                                {status === 'loading' ? 'Sending...' : 'Send message'}
                            </button>
                            {status === 'success' && <p className="feedback success">Message saved successfully.</p>}
                            {status === 'error' && <p className="feedback error">Could not send the message.</p>}
                        </form>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div>
                    <a href="https://github.com" target="_blank" rel="noreferrer">Github</a>
                    <a href="https://t.me" target="_blank" rel="noreferrer">Telegram</a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href="mailto:emir@example.com">Email</a>
                </div>
                <p>© 2026 Emir Ibragimov. Built with React, FastAPI, and PostgreSQL.</p>
            </footer>
        </div>
    );
}

export default App;
