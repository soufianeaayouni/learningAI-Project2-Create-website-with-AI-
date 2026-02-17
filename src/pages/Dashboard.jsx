import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { doc, getDoc, collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { Plus, Briefcase, FileText, LogOut } from 'lucide-react';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview'); // overview, post-job, my-jobs, applications

    // Employer Form State
    const [jobForm, setJobForm] = useState({
        title: '', location: '', salary: '', type: 'Full-time', description: '', requirements: '', benefits: ''
    });
    const [postSuccess, setPostSuccess] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            if (currentUser) {
                try {
                    const docRef = doc(db, "users", currentUser.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setUserProfile(docSnap.data());
                    }
                } catch (error) {
                    console.error("Error fetching profile:", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchProfile();
    }, [currentUser]);

    useEffect(() => {
        const fetchData = async () => {
            if (!currentUser || !userProfile) return;

            setDataLoading(true);
            try {
                if (activeTab === 'applications' && userProfile.role === 'seeker') {
                    const q = query(collection(db, "applications"), where("applicantId", "==", currentUser.uid), orderBy("appliedAt", "desc"));
                    const querySnapshot = await getDocs(q);
                    const apps = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                    setData(apps);
                } else if (activeTab === 'my-jobs' && userProfile.role === 'employer') {
                    const q = query(collection(db, "jobs"), where("employerId", "==", currentUser.uid), orderBy("createdAt", "desc"));
                    const querySnapshot = await getDocs(q);
                    const jobs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                    setData(jobs);
                } else {
                    setData([]); // Clear data if tab is not relevant or role doesn't match
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setDataLoading(false);
            }
        };

        fetchData();
    }, [activeTab, currentUser, userProfile]);


    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/join');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        setPostSuccess('');
        try {
            await addDoc(collection(db, "jobs"), {
                ...jobForm,
                requirements: jobForm.requirements.split('\n').filter(i => i.trim()), // Simple split by line
                benefits: jobForm.benefits.split('\n').filter(i => i.trim()),
                employerId: currentUser.uid,
                company: userProfile.company || 'Confidential',
                createdAt: new Date().toISOString()
            });
            setPostSuccess('Job posted successfully!');
            setJobForm({ title: '', location: '', salary: '', type: 'Full-time', description: '', requirements: '', benefits: '' });
        } catch (error) {
            console.error("Error posting job:", error);
            setPostSuccess('Failed to post job.');
        }
    };

    if (loading) return <div className="page-container"><div className="container">Loading...</div></div>;

    return (
        <div className="page-container">
            <div className={`container ${styles.dashboard}`}>
                <div className={styles.header}>
                    <div>
                        <h1>Hello, {userProfile?.name || currentUser?.email}</h1>
                        <p className={styles.roleBadge}>{userProfile?.role === 'employer' ? 'Employer Account' : 'Job Seeker'}</p>
                    </div>
                    <button className="btn btn-secondary" onClick={handleLogout}>
                        <LogOut size={16} style={{ marginRight: '8px' }} /> Log Out
                    </button>
                </div>

                <div className={styles.grid}>
                    {/* Sidebar Navigation */}
                    <aside className={styles.sidebar}>
                        <nav>
                            <button
                                className={`${styles.navItem} ${activeTab === 'overview' ? styles.active : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                Overview
                            </button>
                            {userProfile?.role === 'employer' ? (
                                <>
                                    <button
                                        className={`${styles.navItem} ${activeTab === 'post-job' ? styles.active : ''}`}
                                        onClick={() => setActiveTab('post-job')}
                                    >
                                        <Plus size={18} /> Post a Job
                                    </button>
                                    <button
                                        className={`${styles.navItem} ${activeTab === 'my-jobs' ? styles.active : ''}`}
                                        onClick={() => setActiveTab('my-jobs')}
                                    >
                                        <Briefcase size={18} /> My Jobs
                                    </button>
                                </>
                            ) : (
                                <button
                                    className={`${styles.navItem} ${activeTab === 'applications' ? styles.active : ''}`}
                                    onClick={() => setActiveTab('applications')}
                                >
                                    <FileText size={18} /> My Applications
                                </button>
                            )}
                        </nav>
                    </aside>

                    {/* Main Content Area */}
                    <main className={styles.content}>
                        {activeTab === 'overview' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div className={styles.card}>
                                    <h2>Welcome Dashboard</h2>
                                    <p>Select an option from the sidebar to manage your {userProfile?.role === 'employer' ? 'hiring' : 'career'}.</p>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'post-job' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div className={styles.card}>
                                    <h2>Post a New Opportunity</h2>
                                    {postSuccess && <div className={styles.success}>{postSuccess}</div>}
                                    <form onSubmit={handlePostJob} className={styles.form}>
                                        <div className={styles.formGroup}>
                                            <label>Job Title</label>
                                            <input required type="text" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} placeholder="e.g. Senior Product Designer" />
                                        </div>
                                        <div className={styles.row}>
                                            <div className={styles.formGroup}>
                                                <label>Location</label>
                                                <input required type="text" value={jobForm.location} onChange={e => setJobForm({ ...jobForm, location: e.target.value })} placeholder="e.g. Remote / New York" />
                                            </div>
                                            <div className={styles.formGroup}>
                                                <label>Salary Range</label>
                                                <input required type="text" value={jobForm.salary} onChange={e => setJobForm({ ...jobForm, salary: e.target.value })} placeholder="e.g. $120k - $150k" />
                                            </div>
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>Job Type</label>
                                            <select value={jobForm.type} onChange={e => setJobForm({ ...jobForm, type: e.target.value })}>
                                                <option>Full-time</option>
                                                <option>Part-time</option>
                                                <option>Contract</option>
                                                <option>Freelance</option>
                                            </select>
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>Description</label>
                                            <textarea required rows={4} value={jobForm.description} onChange={e => setJobForm({ ...jobForm, description: e.target.value })} />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>Requirements (one per line)</label>
                                            <textarea rows={4} value={jobForm.requirements} onChange={e => setJobForm({ ...jobForm, requirements: e.target.value })} placeholder="- Req 1&#10;- Req 2" />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>Benefits (one per line)</label>
                                            <textarea rows={4} value={jobForm.benefits} onChange={e => setJobForm({ ...jobForm, benefits: e.target.value })} placeholder="- Benefit 1&#10;- Benefit 2" />
                                        </div>
                                        <button type="submit" className="btn btn-primary">Publish Job</button>
                                    </form>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'applications' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div className={styles.card}>
                                    <h2>My Applications</h2>
                                    {dataLoading ? <p>Loading...</p> : (
                                        data.length === 0 ? <p className={styles.empty}>You haven't applied to any jobs yet.</p> : (
                                            <ul className={styles.list}>
                                                {data.map(app => (
                                                    <li key={app.id} className={styles.listItem}>
                                                        <div>
                                                            <strong>{app.jobTitle}</strong> at {app.companyName}
                                                            <div className={styles.date}>Applied on {new Date(app.appliedAt).toLocaleDateString()}</div>
                                                        </div>
                                                        <span className={styles.statusBadge}>{app.status}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )
                                    )}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'my-jobs' && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div className={styles.card}>
                                    <h2>My Job Posts</h2>
                                    {dataLoading ? <p>Loading...</p> : (
                                        data.length === 0 ? <p className={styles.empty}>No jobs posted yet.</p> : (
                                            <ul className={styles.list}>
                                                {data.map(job => (
                                                    <li key={job.id} className={styles.listItem}>
                                                        <div>
                                                            <strong>{job.title}</strong>
                                                            <div className={styles.date}>{job.type} • {job.location}</div>
                                                        </div>
                                                        <span className={styles.statusBadge}>Active</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )
                                    )}
                                </div>
                            </motion.div>
                        )}

                    </main>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
