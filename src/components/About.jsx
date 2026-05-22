import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../hoc';
import { textVariant, fadeIn } from '../utils/motion';
import styles from './styles/about.module.css';
import profileImg from '../assets/profile.jpg';

const About = () => (
  <>
    <motion.h1 variants={textVariant()} className={styles.title}>
      About Me
    </motion.h1>

    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '3rem',
        flexWrap: 'wrap',
      }}
    >
      {/* TEXT SECTION */}
      <div className={styles.para}>
        <motion.p variants={fadeIn('', '', 0.5, 1)} className={styles.text}>
          Hi there! I’m{' '}
          <a
            href="https://www.linkedin.com/in/rdivyansh2211/"
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            Divyansh Rathore
          </a>
          , a Computer Science & Engineering student specializing in Artificial
          Intelligence and Data Science at IIIT Senapati Manipur. I’m deeply passionate
          about technology and enjoy exploring how ideas can be transformed into
          meaningful digital experiences.
        </motion.p>

        <motion.p variants={fadeIn('', '', 1, 1)} className={styles.text}>
          My journey in tech started with curiosity and gradually evolved into
          a strong drive to build, learn, and grow. I enjoy working on real-world
          problems, experimenting with new concepts, and continuously improving
          my understanding of how systems work behind the scenes.
        </motion.p>

        <motion.p variants={fadeIn('', '', 1.25, 1)} className={styles.text}>
          Beyond academics, I actively take part in hackathons, technical
          events, and collaborative environments where ideas turn into
          impactful solutions.
        </motion.p>

        <motion.div
          variants={fadeIn('', '', 1.5, 1)}
          className={styles.resumeWrapper}
        >
          <a
            href="https://drive.google.com/file/d/1IXaIi6vifQwQ8dyRojxGBZgWbao09R-J/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className={styles.resumeButton}
          >
            View Resume
          </a>
        </motion.div>
      </div>

      {/* IMAGE */}
      <motion.div
        variants={fadeIn('left', 'spring', 0.6, 1)}
        className={styles.img_container}
      >
        <img
          src={profileImg}
          alt="Divyansh Rathore"
          className={styles.img}
        />
      </motion.div>
    </div>
  </>
);

export default SectionWrapper(About, 'about');
