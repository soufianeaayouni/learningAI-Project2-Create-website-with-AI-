import { motion } from 'framer-motion';
import { CheckCircle, Brain, User, Briefcase } from 'lucide-react';
import styles from './AIMatching.module.css';

const AIMatching = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className={styles.iconWrapper}
                    >
                        <Brain size={48} className={styles.brainIcon} />
                    </motion.div>
                    <motion.h2
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Powered by Advanced AI
                    </motion.h2>
                    <p className={styles.subtitle}>
                        Our algorithm analyzes thousands of data points to find your perfect career match.
                    </p>
                </div>

                <div className={styles.demoContainer}>
                    {/* Candidate Card */}
                    <motion.div
                        className={styles.card}
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.cardHeader}>
                            <User className={styles.cardIcon} />
                            <span>Candidate Profile</span>
                        </div>
                        <div className={styles.cardContent}>
                            <div className={styles.skillTag}>React</div>
                            <div className={styles.skillTag}>Node.js</div>
                            <div className={styles.skillTag}>UX Design</div>
                            <div className={styles.exp}>5 Years Experience</div>
                        </div>
                    </motion.div>

                    {/* Matching Animation */}
                    <div className={styles.matchProcess}>
                        <motion.div
                            className={styles.connectionLine}
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            transition={{ duration: 1, delay: 0.5 }}
                        />
                        <motion.div
                            className={styles.matchBadge}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 1 }}
                        >
                            98% Match
                        </motion.div>
                    </div>

                    {/* Job Card */}
                    <motion.div
                        className={styles.card}
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.cardHeader}>
                            <Briefcase className={styles.cardIcon} />
                            <span>Senior Frontend Dev</span>
                        </div>
                        <div className={styles.cardContent}>
                            <div className={styles.reqTag}>React Expert</div>
                            <div className={styles.reqTag}>Full Stack</div>
                            <div className={styles.reqTag}>Creative</div>
                            <div className={styles.salary}>$120k - $150k</div>
                        </div>
                    </motion.div>
                </div>

                <div className={styles.features}>
                    <div className={styles.featureItem}>
                        <CheckCircle className={styles.checkIcon} />
                        <span>Skill Gap Analysis</span>
                    </div>
                    <div className={styles.featureItem}>
                        <CheckCircle className={styles.checkIcon} />
                        <span>Culture Fit Prediction</span>
                    </div>
                    <div className={styles.featureItem}>
                        <CheckCircle className={styles.checkIcon} />
                        <span>Salary Benchmarking</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIMatching;
