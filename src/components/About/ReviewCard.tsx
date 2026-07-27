import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './ReviewCard.module.css';

interface ReviewCardProps {
  text: string;
  author: string;
  role: string;
  direction?: 'left' | 'right';
}

const ReviewCard = ({ text, author, role, direction = 'right' }: ReviewCardProps) => {
  const xOffset = direction === 'right' ? 30 : -30;
  
  return (
    <motion.div 
      className={styles.reviewCard}
      initial={{ opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className={styles.stars}>
        {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#bd6c3b" color="#bd6c3b" />)}
      </div>
      <p className={styles.text}>"{text}"</p>
      <div className={styles.authorInfo}>
        <span className={styles.author}>{author}</span>
        <span className={styles.role}>{role}</span>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
