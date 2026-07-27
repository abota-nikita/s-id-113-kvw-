import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import styles from './WindowCard.module.css';

interface WindowCardProps {
  title: string;
  description: string;
  index: number;
}

const WindowCard = ({ title, description, index }: WindowCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const shutterVariantsLeft: Variants = {
    closed: { rotateY: 0 },
    open: { rotateY: 144, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 + index * 0.2 } }
  };

  const shutterVariantsRight: Variants = {
    closed: { rotateY: 0 },
    open: { rotateY: -144, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 + index * 0.2 } }
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.8, delay: 0.4 + (index * 0.2) + 0.5, ease: "easeOut" } 
    }
  };

  return (
    <div className={styles.windowWrapper} ref={ref}>
      <div className={styles.windowFrame}>
        {/* Inside Content */}
        <motion.div 
          className={styles.windowContent}
          variants={contentVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h3>{title}</h3>
          <p>{description}</p>
        </motion.div>

        {/* Shutters */}
        <div className={styles.shuttersContainer}>
          <motion.div 
            className={`${styles.shutter} ${styles.shutterLeft}`}
            variants={shutterVariantsLeft}
            initial="closed"
            animate={isInView ? "open" : "closed"}
            style={{ transformOrigin: 'left' }}
          >
            <div className={`${styles.edge} ${styles.edgeRight}`} />
            <div className={`${styles.edge} ${styles.edgeTop}`} />
            <div className={`${styles.edge} ${styles.edgeBottom}`} />
            <div className={`${styles.edge} ${styles.edgeLeftOuter}`} />

            <div className={`${styles.shutterFace} ${styles.faceFront}`}>
              <div className={styles.paneGrid}>
                {[...Array(6)].map((_, i) => (
                  <div key={`left-front-${i}`} className={styles.pane}>
                    <div className={styles.glass} />
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`${styles.shutterFace} ${styles.faceBack}`}>
              <div className={styles.paneGrid}>
                {[...Array(6)].map((_, i) => (
                  <div key={`left-back-${i}`} className={styles.pane}>
                    <div className={styles.glass} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className={`${styles.shutter} ${styles.shutterRight}`}
            variants={shutterVariantsRight}
            initial="closed"
            animate={isInView ? "open" : "closed"}
            style={{ transformOrigin: 'right' }}
          >
            <div className={`${styles.edge} ${styles.edgeLeft}`} />
            <div className={`${styles.edge} ${styles.edgeTop}`} />
            <div className={`${styles.edge} ${styles.edgeBottom}`} />
            <div className={`${styles.edge} ${styles.edgeRightOuter}`} />

            <div className={`${styles.shutterFace} ${styles.faceFront}`}>
              <div className={styles.paneGrid}>
                {[...Array(6)].map((_, i) => (
                  <div key={`right-front-${i}`} className={styles.pane}>
                    <div className={styles.glass} />
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.shutterFace} ${styles.faceBack}`}>
              <div className={styles.paneGrid}>
                {[...Array(6)].map((_, i) => (
                  <div key={`right-back-${i}`} className={styles.pane}>
                    <div className={styles.glass} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WindowCard;
