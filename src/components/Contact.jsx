import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../hoc';
import { fadeIn, textVariant, slideIn } from '../utils/motion';
import contact from '../assets/contact.svg';
import style from './styles/contact.module.css';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert('Message sent successfully!');
        setForm({ name: '', email: '', message: '' });
      } else {
        alert('Failed to send message.');
      }
    } catch (error) {
      alert('Server error. Try again later.');
    }
  };

  return (
    <>
      <motion.h1 variants={textVariant()} className={style.title}>
        Get in Touch!
      </motion.h1>

      <motion.p variants={fadeIn('', '', 0.15, 1)} className={style.subtitle}>
        I&apos;m always excited to hear about new opportunities and collaborations.
        Don&apos;t hesitate to reach out and let&apos;s make something great.
      </motion.p>

      <div className={style.container}>
        {/* FORM */}
        <motion.form
          variants={slideIn('left', '', 0, 1)}
          onSubmit={handleSubmit}
          className={style.form_container}
        >
          <div className={style.form}>
            <h4 className={style.form_title}>Contact Me</h4>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              className={style.input}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className={style.input}
            />

            <textarea
              name="message"
              placeholder="Your message"
              rows="8"
              value={form.message}
              onChange={handleChange}
              required
              className={`${style.input} ${style.textarea}`}
            />

            <button type="submit" className={style.btn_container}>
              <span className={style.btn_hover}>Get in touch</span>
              <span className={style.btn}>Get in touch</span>
            </button>
          </div>
        </motion.form>

        {/* IMAGE */}
        <motion.div
          variants={slideIn('right', '', 0, 1)}
          className={style.img_container}
        >
          <img src={contact} alt="contact" className={style.img} />
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, 'contact');
