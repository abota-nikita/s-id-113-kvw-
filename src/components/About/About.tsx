import WindowCard from './WindowCard';
import ReviewCard from './ReviewCard';
import styles from './About.module.css';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Energy Efficiency",
    description: "Multi-chamber profiles and low-E glass ensure maximum thermal insulation, significantly reducing heating and cooling costs."
  },
  {
    title: "Acoustic Comfort",
    description: "Premium soundproofing technology blocks out city noise, creating a tranquil environment inside your home."
  },
  {
    title: "Timeless Design",
    description: "Minimalist frames and hidden hinges provide a clean, modern aesthetic that complements any architectural style."
  }
];

const reviews = [
  {
    text: "The energy savings were noticeable within the first month. Our home feels so much warmer now, and the draft is completely gone.",
    author: "Elena M.",
    role: "Homeowner in Kyiv"
  },
  {
    text: "I live right next to a busy avenue. After installing these windows, it's like someone pressed the mute button on the city.",
    author: "Maxim S.",
    role: "Apartment Resident"
  },
  {
    text: "As an architect, I appreciate the slim profiles and modern finish. They perfectly complement contemporary interior designs.",
    author: "Anna V.",
    role: "Interior Architect"
  }
];

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2>The Anatomy of Perfection</h2>
          <p>Discover what makes our Euro-windows the superior choice.</p>
        </motion.div>

        <div className={styles.grid}>
          {/* Row 1 */}
          <div className={`${styles.gridItem} ${styles.left}`}>
            <WindowCard title={features[0].title} description={features[0].description} />
          </div>
          <div className={`${styles.gridItem} ${styles.right}`}>
            <ReviewCard text={reviews[0].text} author={reviews[0].author} role={reviews[0].role} direction="right" />
          </div>

          {/* Row 2 */}
          <div className={`${styles.gridItem} ${styles.left}`}>
            <ReviewCard text={reviews[1].text} author={reviews[1].author} role={reviews[1].role} direction="left" />
          </div>
          <div className={`${styles.gridItem} ${styles.right}`}>
            <WindowCard title={features[1].title} description={features[1].description} />
          </div>

          {/* Row 3 */}
          <div className={`${styles.gridItem} ${styles.left}`}>
            <WindowCard title={features[2].title} description={features[2].description} />
          </div>
          <div className={`${styles.gridItem} ${styles.right}`}>
            <ReviewCard text={reviews[2].text} author={reviews[2].author} role={reviews[2].role} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
