import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '../../components/Header/Header';
import styles from './CatalogPage.module.css';

const catalog = [
  {
    id: 1,
    name: 'Classic Casement',
    description: 'Timeless design with superior ventilation. Double-pane glazing for energy efficiency.',
    price: 'from $380',
    image: '/window1.png',
    tags: ['Double Pane', 'Wood Frame', 'Energy A+'],
  },
  {
    id: 2,
    name: 'Euro Sliding',
    description: 'Space-saving sliding mechanism. Perfect for balconies and terraces.',
    price: 'from $520',
    image: '/window2.png',
    tags: ['Triple Pane', 'Aluminum', 'Soundproof'],
  },
  {
    id: 3,
    name: 'Panoramic Fixed',
    description: 'Maximise your view with our frameless panoramic glass panels.',
    price: 'from $690',
    image: '/window3.png',
    tags: ['Panoramic', 'Tempered Glass', 'UV Filter'],
  },
  {
    id: 4,
    name: 'Tilt & Turn',
    description: 'European tilt-and-turn functionality for flexible ventilation control.',
    price: 'from $430',
    image: '/window1.png',
    tags: ['Tilt & Turn', 'PVC Frame', 'Burglar-Proof'],
  },
  {
    id: 5,
    name: 'Bay Window Set',
    description: 'Create a stunning architectural feature with our custom bay window configurations.',
    price: 'from $1,200',
    image: '/window2.png',
    tags: ['Custom Size', 'Triple Pane', 'Premium'],
  },
  {
    id: 6,
    name: 'Skylight Pro',
    description: 'Bring natural light from above. Motorised opening with rain sensor.',
    price: 'from $750',
    image: '/window3.png',
    tags: ['Motorised', 'Rain Sensor', 'Roof Mount'],
  },
];

const CatalogPage = () => {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className={styles.back}>
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            className={styles.pageHeader}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1>Our <span className={styles.accent}>Collection</span></h1>
            <p>Explore our full range of premium European windows — crafted for lasting beauty and performance.</p>
          </motion.div>

          <div className={styles.grid}>
            {catalog.map((item, i) => (
              <motion.div
                key={item.id}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className={styles.imageWrap}>
                  <img src={item.image} alt={item.name} />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.tags}>
                    {item.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.price}>{item.price}</span>
                    <button className={styles.inquireBtn}>Inquire</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default CatalogPage;
