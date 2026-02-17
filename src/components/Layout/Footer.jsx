import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.brandSection}>
                    <div className={styles.logo}>
                        <Zap className={styles.icon} />
                        <span>HIR AI</span>
                    </div>
                    <p className={styles.tagline}>
                        Connecting talent with opportunity through the power of AI.
                    </p>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                        <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        <a href="#" aria-label="GitHub"><Github size={20} /></a>
                    </div>
                </div>

                <div className={styles.linksSection}>
                    <h4>Company</h4>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/company">Careers</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className={styles.linksSection}>
                    <h4>Resources</h4>
                    <ul>
                        <li><Link to="/jobs">Find Jobs</Link></li>
                        <li><Link to="/join">Join Portal</Link></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                    </ul>
                </div>

                <div className={styles.newsletterSection}>
                    <h4>Stay Updated</h4>
                    <p>Get the latest AI job trends delivered to your inbox.</p>
                    <form className={styles.newsletterForm}>
                        <div className={styles.inputGroup}>
                            <Mail size={16} className={styles.inputIcon} />
                            <input type="email" placeholder="Enter your email" required />
                        </div>
                        <button type="submit" className="btn btn-primary">Subscribe</button>
                    </form>
                    <label className={styles.consent}>
                        <input type="checkbox" required />
                        <span>I agree to the privacy policy.</span>
                    </label>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} HIR AI. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
