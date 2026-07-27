import styles from './ShowcaseCarousel.module.css';

const images = [
  '/window1.png',
  '/window2.png',
  '/window3.png',
  '/window1.png',
  '/window2.png',
  '/window3.png'
];

const Track = ({ direction = 'left' }: { direction?: 'left' | 'right' }) => (
  <div className={`${styles.track} ${direction === 'right' ? styles.reverse : ''}`}>
    <div className={styles.trackContent}>
      {images.map((src, i) => (
        <div key={i} className={styles.card}>
          <img src={src} alt={`Showcase window ${i}`} />
        </div>
      ))}
      {images.map((src, i) => (
        <div key={`dup-${i}`} className={styles.card}>
          <img src={src} alt={`Showcase window duplicate ${i}`} />
        </div>
      ))}
    </div>
  </div>
);

const ShowcaseCarousel = () => {
  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        <Track direction="left" />
        <Track direction="right" />
        <Track direction="left" />
      </div>
    </section>
  );
};

export default ShowcaseCarousel;
