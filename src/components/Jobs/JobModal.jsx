import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { db } from '../../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import styles from './JobModal.module.css';

const JobModal = ({ job, onClose }) => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);

    if (!job) return null;

    const handleApply = async () => {
        if (!currentUser) {
            navigate('/join');
            return;
        }

        setApplying(true);
        try {
            await addDoc(collection(db, "applications"), {
                jobId: job.id,
                jobTitle: job.title,
                companyName: job.company,
                applicantId: currentUser.uid,
                applicantEmail: currentUser.email,
                status: 'applied',
                appliedAt: new Date().toISOString()
            });
            setApplied(true);
            setTimeout(() => {
                setApplied(false);
                onClose();
            }, 2000);
        } catch (error) {
            console.error("Error applying:", error);
            alert("Failed to apply. Please try again.");
        } finally {
            setApplying(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                className={styles.overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className={styles.modal}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                        <X size={24} />
                    </button>

                    <div className={styles.header}>
                        <div className={styles.headerTop}>
                            <div className={styles.companyLogo} style={{ backgroundColor: job.color }}>
                                {job.company[0]}
                            </div>
                            <div>
                                <h2 className={styles.title}>{job.title}</h2>
                                <p className={styles.company}>{job.company}</p>
                            </div>
                        </div>

                        <div className={styles.tags}>
                            <span className={styles.tag}><MapPin size={14} /> {job.location}</span>
                            <span className={styles.tag}><DollarSign size={14} /> {job.salary}</span>
                            <span className={styles.tag}><Clock size={14} /> {job.type}</span>
                        </div>
                    </div>

                    <div className={styles.content}>
                        <div className={styles.scrollArea}>
                            <section className={styles.section}>
                                <h3>Job Description</h3>
                                <p>{job.description}</p>
                            </section>

                            <section className={styles.section}>
                                <h3>Requirements</h3>
                                <ul className={styles.list}>
                                    {job.requirements && job.requirements.map((req, index) => (
                                        <li key={index}>
                                            <CheckCircle size={16} className={styles.listIcon} />
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section className={styles.section}>
                                <h3>Benefits</h3>
                                <ul className={styles.list}>
                                    {job.benefits && job.benefits.map((benefit, index) => (
                                        <li key={index}>
                                            <CheckCircle size={16} className={styles.listIcon} />
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        <div className={styles.footer}>
                            <button
                                className="btn btn-primary"
                                style={{ width: '100%' }}
                                onClick={handleApply}
                                disabled={applying || applied}
                            >
                                {applied ? 'Application Sent!' : (applying ? 'Sending...' : 'Apply for this Role')}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default JobModal;
