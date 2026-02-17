import { MapPin, Globe, Users } from 'lucide-react';
import LatestJobs from '../components/Home/LatestJobs';
import Meta from '../components/SEO/Meta';
import styles from './Company.module.css';

const Company = () => {
    return (
        <div className="page-container">
            <Meta
                title="TechFlow - Company Profile"
                description="Learn about TechFlow's culture, mission, and open positions."
            />
            {/* Hero / Cover */}
            <div className={styles.cover}>
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80" alt="Office" className={styles.coverImage} />
            </div>

            <div className="container">
                <div className={styles.header}>
                    <div className={styles.logoWrapper}>
                        <img src="https://ui-avatars.com/api/?name=Tech+Flow&background=6C63FF&color=fff&size=128" alt="TechFlow Logo" className={styles.companyLogo} />
                    </div>
                    <div className={styles.companyInfo}>
                        <h1 className={styles.companyName}>TechFlow</h1>
                        <div className={styles.meta}>
                            <span><MapPin size={16} /> San Francisco, CA</span>
                            <span><Globe size={16} /> techflow.io</span>
                            <span><Users size={16} /> 500-1000 employees</span>
                        </div>
                    </div>
                    <button className="btn btn-primary">Follow Company</button>
                </div>

                <div className={styles.contentGrid}>
                    <div className={styles.mainContent}>
                        <section className={styles.section}>
                            <h2>About Us</h2>
                            <p>
                                TechFlow is a leading innovator in the fintech space, dedicated to democratizing financial services through technology.
                                We believe in building products that are not only powerful but also accessible to everyone.
                                Our team is composed of passionate individuals who are driven by a shared mission to change the world.
                            </p>
                            <p>
                                Founded in 2015, we have grown from a small garage startup to a global company with offices in 3 continents.
                                We value transparency, inclusivity, and continuous learning.
                            </p>
                        </section>

                        <section className={styles.section}>
                            <h2>Company Culture</h2>
                            <div className={styles.gallery}>
                                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" alt="Team meeting" />
                                <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=400&q=80" alt="Office dog" />
                                <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=80" alt="Conference" />
                            </div>
                        </section>

                        <section className={styles.section}>
                            <h2>Open Positions</h2>
                            {/* Reuse LatestJobs for now, ideally filter by company */}
                            <LatestJobs />
                        </section>
                    </div>

                    <aside className={styles.sidebar}>
                        <div className={styles.widget}>
                            <h3>Perks & Benefits</h3>
                            <ul className={styles.benefitsList}>
                                <li>🏥 Full Health Coverage</li>
                                <li>✈️ Unlimited PTO</li>
                                <li>💻 Latest Mackbook Pro</li>
                                <li>🏋️ Gym Reimbursement</li>
                                <li>🥗 Free Lunch</li>
                            </ul>
                        </div>
                        <div className={styles.widget}>
                            <h3>Tech Stack</h3>
                            <div className={styles.techTags}>
                                <span>React</span>
                                <span>Node.js</span>
                                <span>AWS</span>
                                <span>Python</span>
                                <span>TypeScript</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Company;
