'use client';
import { FormEvent, useState } from 'react';
import './ContactForm.css';

export default function ContactForm({ dict }: { dict: any }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const phoneNumber = '5491122550800';
    const text = `Hola!%0A%0A*Mi nombre es:* ${formData.name}%0A*Mi correo:* ${formData.email}%0A*Consulta:* ${formData.message}`;
    const url = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="section contact">
      <div className="container contact-container">
        <div className="contact-text">
          <h2 className="section-title text-gradient" style={{textAlign: 'left', marginBottom: '1rem'}}>
            {dict.contact.title}
          </h2>
          <p>{dict.contact.subtitle}</p>
        </div>
        
        <form className="contact-form glass-card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">{dict.contact.name}</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">{dict.contact.email}</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">{dict.contact.message}</label>
            <textarea 
              id="message" 
              name="message" 
              rows={4} 
              required
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">{dict.contact.submit}</button>
        </form>
      </div>
    </section>
  );
}
