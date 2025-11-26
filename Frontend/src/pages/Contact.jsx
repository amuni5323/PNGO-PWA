// src/pages/Contact.jsx
import React from 'react';
import Header from '../component/layout/Header';
import Footer from '../component/layout/Footer';

const Contact = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <main className="flex-grow-1 container py-5" style={{ maxWidth: '600px' }}>
        <h1 className="mb-4 fw-bold">Contact Us</h1>
        <p>If you have questions or need support, reach out to us.</p>

        <form className="mt-4">
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input 
              type="text" 
              className="form-control" 
              id="name" 
              placeholder="Your Name" 
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              className="form-control" 
              id="email" 
              placeholder="your@email.com" 
            />
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea 
              className="form-control" 
              id="message" 
              rows="5" 
              placeholder="Your Message"
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
