import styles from './Contact.module.css';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../../assets/logo.png';

const Contact = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.cta}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to upgrade your view?</h2>
          <p>Get in touch for a free consultation and measurement.</p>
          <a href="mailto:hello@kyivswindows.com" className={styles.ctaButton}>
            Contact Us <ArrowRight size={20} />
          </a>
        </motion.div>

        <motion.div 
          className={styles.logoContainer}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img src={logo} alt="Kyiv's Windows Logo" className={styles.largeLogo} />
          <span className={styles.logoText}>Kyiv's Windows</span>
        </motion.div>

        <div className={styles.info}>
          <div className={styles.infoBlock}>
            <MapPin size={24} className={styles.icon} />
            <p>12 Khreshchatyk St<br/>Kyiv, Ukraine 01001</p>
          </div>
          <div className={styles.infoBlock}>
            <Phone size={24} className={styles.icon} />
            <p>+380 44 123 4567<br/>Mon-Fri, 9am - 6pm</p>
          </div>
          <div className={styles.infoBlock}>
            <Mail size={24} className={styles.icon} />
            <p>hello@kyivswindows.com<br/>Support 24/7</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Kyiv's Windows. All rights reserved.</p>
          <div className={styles.legal}>
            <a href="https://github.com/abota-nikita" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
