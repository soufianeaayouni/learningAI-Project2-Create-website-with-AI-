import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.background}>
                <div className={styles.blob1}></div>
                <div className={styles.blob2}></div>
            </div>

            <div className={`container ${styles.content}`}>
                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Your Future Awaits – <br />
                    <span className="text-gradient">Discover Opportunities with AI</span>
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Let our advanced AI match you with your dream job perfectly.
                </motion.p>

                <motion.form
                    className={styles.searchBar}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className={styles.inputGroup}>
                        <Search className={styles.icon} />
                        <input type="text" placeholder="Job title or keyword" />
                    </div>
                    <div className={styles.divider}></div>
                    <div className={styles.inputGroup}>
                        <MapPin className={styles.icon} />
                        <input type="text" placeholder="Location" />
                    </div>
                    <div className={styles.divider}></div>
                    <div className={styles.inputGroup}>
                        <Briefcase className={styles.icon} />
                        <select>
                            <option value="">Job Type</option>
                            <option value="full-time">Full-time</option>
                            <option value="part-time">Part-time</option>
                            <option value="remote">Remote</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Search Jobs
                    </button>
                </motion.form>

                <motion.div
                    className={styles.stats}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>10k+</span>
                        <span className={styles.statLabel}>Jobs Posted</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>98%</span>
                        <span className={styles.statLabel}>Match Rate</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>24h</span>
                        <span className={styles.statLabel}>Avg. Hiring Time</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
