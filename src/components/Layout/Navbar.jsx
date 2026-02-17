import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { currentUser } = useAuth();

    const toggleMenu = () => setIsOpen(!isOpen);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Job Search', path: '/jobs' },
        { name: 'About', path: '/about' },
    ];

    if (currentUser) {
        links.push({ name: 'Dashboard', path: '/dashboard' });
    } else {
        links.push({ name: 'Join Portal', path: '/join' });
    }

    return (
        <header className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link to="/" className={styles.logo}>
                    <Sparkles className={styles.icon} />
                    <span>HIR AI</span>
                </Link>

                {/* Desktop Menu */}
                <nav className={styles.desktopNav}>
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
                        >
                            {link.name}
                            {location.pathname === link.path && (
                                <motion.div
                                    className={styles.underline}
                                    layoutId="underline"
                                />
                            )}
                        </Link>
                    ))}
                    <Link to="/contact" className="btn btn-primary">
                        Find Jobs
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button className={styles.menuToggle} onClick={toggleMenu} aria-label="Toggle menu">
                    {isOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu */}
                {isOpen && (
                    <motion.nav
                        className={styles.mobileNav}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={styles.mobileLink}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/contact" className={`btn btn-primary ${styles.mobileBtn}`} onClick={() => setIsOpen(false)}>
                            Find Jobs
                        </Link>
                    </motion.nav>
                )}
            </div>
        </header>
    );
};

export default Navbar;
