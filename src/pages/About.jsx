import { motion } from 'framer-motion';
import Meta from '../components/SEO/Meta';
import styles from './About.module.css';

const About = () => {
    return (
        <div className="page-container">
            <Meta
                title="About Us"
                description="We are revolutionizing the hiring process with ethical and efficient AI."
            />
            <div className={`container ${styles.container}`}>
                <section className={styles.intro}>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.title}
                    >
                        Revolutionizing Hiring with AI
                    </motion.h1>
                    <p className={styles.lead}>
                        At HIR AI, we believe everyone deserves a job they love. We're using cutting-edge artificial intelligence to make that a reality for millions of people worldwide.
                    </p>
                </section>

                <section className={styles.mission}>
                    <div className={styles.card}>
                        <h2>Our Mission</h2>
                        <p>To eliminate bias and inefficiency in the hiring process, connecting talent with opportunity purely based on potential and fit.</p>
                    </div>
                    <div className={styles.card}>
                        <h2>Our Vision</h2>
                        <p>A world where career growth is accessible to all, powered by transparent and intelligent technology.</p>
                    </div>
                </section>

                <section className={styles.team}>
                    <h2>Meet the Team</h2>
                    <div className={styles.teamGrid}>
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className={styles.teamMember}>
                                <div className={styles.memberImage}></div>
                                <h3>Alex Johnson</h3>
                                <p>Co-Founder & CEO</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
