import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, Mail } from 'lucide-react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, signOut } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import Meta from '../components/SEO/Meta';
import styles from './Join.module.css';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={styles.faqItem} onClick={() => setIsOpen(!isOpen)}>
            <div className={styles.faqQuestion}>
                <span>{question}</span>
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
            {isOpen && <div className={styles.faqAnswer}>{answer}</div>}
        </div>
    );
};

const Join = () => {
    const [activeTab, setActiveTab] = useState('seeker');
    const [isLogin, setIsLogin] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [error, setError] = useState('');
    const [verificationSent, setVerificationSent] = useState(false); // Added state
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (isLogin) {
                const userCredential = await signInWithEmailAndPassword(auth, email, password);
                if (!userCredential.user.emailVerified) {
                    setError("Please verify your email before logging in.");
                    await signOut(auth); // Ensure they stay logged out
                    return;
                }
                navigate('/dashboard');
            } else {
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);

                // Save user profile to Firestore
                await setDoc(doc(db, "users", userCredential.user.uid), {
                    name: name,
                    email: email,
                    role: activeTab === 'employer' ? 'employer' : 'seeker',
                    company: activeTab === 'employer' ? company : '',
                    createdAt: new Date().toISOString()
                });

                try {
                    await sendEmailVerification(userCredential.user);
                    await signOut(auth); // Prevent auto-login
                    setVerificationSent(true);
                } catch (emailErr) {
                    console.error("Failed to send verification email:", emailErr);
                    setError("Account created, but could not send verification email. " + emailErr.message);
                }
            }
        } catch (err) {
            console.error(err);
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
                setError('Email password is incorrect');
            } else if (err.code === 'auth/email-already-in-use') {
                setError('user already exists.please sign in');
            } else {
                setError(err.message);
            }
        }
    };

    const toggleMode = (e) => {
        e.preventDefault();
        setIsLogin(!isLogin);
        setError('');
        setVerificationSent(false); // Reset verification status on mode change
    };

    if (verificationSent) {
        return (
            <div className="page-container">
                <Meta title="Verify Email" description="Verify your email address." />
                <div className={`container ${styles.container}`} style={{ display: 'flex', justifyContent: 'center' }}>
                    <motion.div
                        className={styles.formSection}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ maxWidth: '500px', width: '100%', textAlign: 'center', padding: '3rem' }}
                    >
                        <div style={{ background: 'rgba(132, 94, 194, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                            <Mail size={32} color="var(--color-kobe)" />
                        </div>
                        <h2 style={{ marginBottom: '1rem' }}>Check your inbox</h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: '1.6' }}>
                            We have sent you a verification email to <strong>{email}</strong>. <br />
                            Please verify it and log in.
                        </p>
                        <button
                            className="btn btn-primary"
                            onClick={() => {
                                setVerificationSent(false);
                                setIsLogin(true);
                            }}
                            style={{ width: '100%' }}
                        >
                            Log In
                        </button>
                        <button
                            className={styles.linkBtn}
                            onClick={() => setVerificationSent(false)}
                            style={{ marginTop: '1rem' }}
                        >
                            Back
                        </button>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <Meta
                title={isLogin ? "Log In" : "Join Portal"}
                description="Sign up or log in to HIR AI."
            />
            <div className={`container ${styles.container}`}>
                <div className={styles.formSection}>
                    {!isLogin && (
                        <div className={styles.tabs}>
                            <button
                                className={`${styles.tab} ${activeTab === 'seeker' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('seeker')}
                            >
                                Job Seeker
                            </button>
                            <button
                                className={`${styles.tab} ${activeTab === 'employer' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('employer')}
                            >
                                Employer
                            </button>
                        </div>
                    )}

                    <motion.form
                        className={styles.form}
                        key={isLogin ? 'login' : activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        onSubmit={handleSubmit}
                    >
                        <h2>
                            {isLogin
                                ? 'Welcome Back'
                                : (activeTab === 'seeker' ? 'Find Your Dream Job' : 'Hire Top Talent')}
                        </h2>
                        <p className={styles.formSubtitle}>
                            {isLogin
                                ? 'Log in to access your dashboard.'
                                : (activeTab === 'seeker'
                                    ? 'Join thousands of professionals advancing their careers.'
                                    : 'Access a curated pool of pre-vetted candidates.')}
                        </p>

                        {error && <div className={styles.error}>{error}</div>}

                        {!isLogin && (
                            <div className={styles.formGroup}>
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        )}

                        <div className={styles.formGroup}>
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="Min. 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        {!isLogin && activeTab === 'employer' && (
                            <div className={styles.formGroup}>
                                <label>Company Name</label>
                                <input
                                    type="text"
                                    placeholder="Acme Corp"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                    required
                                />
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                            {isLogin ? 'Log In' : (activeTab === 'seeker' ? 'Create Account' : 'Start Hiring')}
                        </button>

                        <p className={styles.loginLink}>
                            {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <button className={styles.linkBtn} onClick={toggleMode}>
                                {isLogin ? 'Sign up' : 'Log in'}
                            </button>
                        </p>
                    </motion.form>
                </div>

                <div className={styles.infoSection}>
                    <div className={styles.benefits}>
                        <h3>Why Join HIR AI?</h3>
                        <ul>
                            <li><Check size={18} className={styles.check} /> AI-Powered Matching Algorithm</li>
                            <li><Check size={18} className={styles.check} /> Exclusive salary insights</li>
                            <li><Check size={18} className={styles.check} /> Direct messaging with recruiters</li>
                            <li><Check size={18} className={styles.check} /> One-click applications</li>
                        </ul>
                    </div>

                    <div className={styles.faq}>
                        <h3>Frequently Asked Questions</h3>
                        <FAQItem
                            question="Is HIR AI free for job seekers?"
                            answer="Yes! Creating a profile and applying to jobs is completely free for candidates."
                        />
                        <FAQItem
                            question="How does the AI matching work?"
                            answer="Our algorithm analyzes your skills, experience, and preferences to match you with roles where you're most likely to succeed."
                        />
                        <FAQItem
                            question="Can I hide my profile from my current employer?"
                            answer="Absolutely. We have strict privacy controls that allow you to block specific companies from seeing your profile."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Join;
