import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import JobModal from '../Jobs/JobModal';
import styles from './LatestJobs.module.css';

const jobs = [
    {
        id: 1,
        title: 'Senior UX Designer',
        company: 'TechFlow',
        location: 'San Francisco, CA',
        salary: '$120k - $160k',
        type: 'Full-time',
        color: '#E0BBE4',
        description: 'We are looking for a Senior UX Designer to lead our design team. You will be responsible for creating intuitive and beautiful user experiences for our flagship fintech product. You will work closely with product managers and engineers to translate user needs into interactive designs.',
        requirements: [
            '5+ years of experience in UX/UI design',
            'Strong portfolio demonstrating user-centered design process',
            'Proficiency in Figma, Sketch, or Adobe XD',
            'Experience with design systems and prototyping',
            'Excellent communication and collaboration skills'
        ],
        benefits: [
            'Competitive salary and equity',
            'Health, dental, and vision insurance',
            'Flexible work hours and remote options',
            'Professional development budget'
        ]
    },
    {
        id: 2,
        title: 'AI Research Scientist',
        company: 'NeuralNet',
        location: 'Remote',
        salary: '$180k - $250k',
        type: 'Remote',
        color: '#957DAD',
        description: 'Join our research team to push the boundaries of artificial intelligence. You will work on developing novel algorithms for natural language processing and computer vision. Ideally, you have a strong background in machine learning and a passion for solving complex problems.',
        requirements: [
            'PhD or MS in Computer Science, AI, or related field',
            'Deep understanding of deep learning architectures (Transformers, CNNs, RNNs)',
            'Proficiency in Python and PyTorch/TensorFlow',
            'Track record of publications in top-tier conferences',
            'Ability to work independently in a remote environment'
        ],
        benefits: [
            'Top-tier compensation package',
            '100% remote work culture',
            'Annual company retreats',
            'Generous vacation policy'
        ]
    },
    {
        id: 3,
        title: 'Frontend Developer',
        company: 'Creative Inc',
        location: 'New York, NY',
        salary: '$100k - $130k',
        type: 'Full-time',
        color: '#D291BC',
        description: 'Creative Inc is seeking a talented Frontend Developer to build pixel-perfect user interfaces. You will be working with a team of designers and backend developers to deliver high-quality web applications. A keen eye for detail and a passion for convenient UI is a must.',
        requirements: [
            '3+ years of experience with React.js',
            'Solid understanding of HTML, CSS, and JavaScript (ES6+)',
            'Experience with state management (Redux, Context API, or Zustand)',
            'Familiarity with modern build tools (Vite, Webpack)',
            'Knowledge of accessibility standards (WCAG)'
        ],
        benefits: [
            'Creative and collaborative office environment',
            'Health and wellness stipend',
            'Dog-friendly office',
            'Weekly team lunches'
        ]
    },
    {
        id: 4,
        title: 'Product Manager',
        company: 'Growth.io',
        location: 'Austin, TX',
        salary: '$140k - $170k',
        type: 'Hybrid',
        color: '#FEC8D8',
        description: 'We are hiring a Product Manager to drive the product vision and strategy for our growth platform. You will prioritize the roadmap, define feature requirements, and work with the engineering team to deliver value to our customers.',
        requirements: [
            '4+ years of product management experience',
            'Experience in SaaS B2B products',
            'Strong analytical and data-driven decision-making skills',
            'Ability to influence cross-functional teams without authority',
            'Excellent written and verbal communication skills'
        ],
        benefits: [
            'Stock options',
            'Hybrid work model (3 days in office)',
            'Comprehensive healthcare plan',
            'Unlimited PTO'
        ]
    },
];

const LatestJobs = () => {
    const [selectedJob, setSelectedJob] = useState(null);

    const handleApplyClick = (job) => {
        setSelectedJob(job);
    };

    const handleCloseModal = () => {
        setSelectedJob(null);
    };

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Latest Opportunities</h2>
                    <Link to="/jobs" className={styles.viewAll}>
                        View all jobs <ArrowRight size={16} />
                    </Link>
                </div>

                <div className={styles.grid}>
                    {jobs.map((job, index) => (
                        <motion.div
                            key={job.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            onClick={() => handleApplyClick(job)}
                        >
                            <div
                                className={styles.cardAccent}
                                style={{ backgroundColor: job.color }}
                            ></div>
                            <div className={styles.cardContent}>
                                <div className={styles.topRow}>
                                    <span className={styles.typeBadge}>{job.type}</span>
                                    <span className={styles.company}>{job.company}</span>
                                </div>
                                <h3 className={styles.jobTitle}>{job.title}</h3>

                                <div className={styles.meta}>
                                    <div className={styles.metaItem}>
                                        <MapPin size={14} /> {job.location}
                                    </div>
                                    <div className={styles.metaItem}>
                                        <DollarSign size={14} /> {job.salary}
                                    </div>
                                </div>

                                <button
                                    className={styles.applyBtn}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleApplyClick(job);
                                    }}
                                >
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <JobModal job={selectedJob} onClose={handleCloseModal} />
        </section>
    );
};

export default LatestJobs;
