import WindowCard from './WindowCard';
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
            <WindowCard index={0} title={features[0].title} description={features[0].description} />
          </div>
          <div className={`${styles.gridItem} ${styles.right} ${styles.empty}`}></div>

          {/* Row 2 */}
          <div className={`${styles.gridItem} ${styles.left} ${styles.empty}`}></div>
          <div className={`${styles.gridItem} ${styles.right}`}>
            <WindowCard index={1} title={features[1].title} description={features[1].description} />
          </div>

          {/* Row 3 */}
          <div className={`${styles.gridItem} ${styles.left}`}>
            <WindowCard index={2} title={features[2].title} description={features[2].description} />
          </div>
          <div className={`${styles.gridItem} ${styles.right} ${styles.empty}`}></div>
        </div>
      </div>
    </section>
  );
};

export default About;
