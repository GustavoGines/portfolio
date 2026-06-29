import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-content">
          <h2 className="section-title">¿Hablamos?</h2>
          <p className="contact-text">
            Estoy disponible para nuevos desafíos. Si buscas un perfil Full Stack para 
            el desarrollo de sistemas seguros y eficientes, no dudes en contactarme.
          </p>
          <div className="social-links">
            <a href="https://github.com/GustavoGines" target="_blank" rel="noreferrer" title="GitHub">
              <GithubIcon size={24} />
            </a>
            <a href="https://www.linkedin.com/in/gustavo-alejandro-gines/" target="_blank" rel="noreferrer" title="LinkedIn">
              <LinkedinIcon size={24} />
            </a>
            <a href="https://wa.me/5493704787285" target="_blank" rel="noreferrer" title="WhatsApp">
              <MessageCircle size={24} />
            </a>
            <a href="mailto:ginesparker95@gmail.com" title="Email">
              <Mail size={24} />
            </a>
          </div>
          <a href="https://wa.me/5493704787285" className="btn btn-primary" target="_blank" rel="noreferrer">
            Enviar Mensaje
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
