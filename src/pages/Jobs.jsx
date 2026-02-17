import JobFilters from '../components/Jobs/JobFilters';
import LatestJobs from '../components/Home/LatestJobs';
import { Search, MapPin } from 'lucide-react';
import Meta from '../components/SEO/Meta';
import styles from './Jobs.module.css';

const Jobs = () => {
    return (
        <div className="page-container">
            <Meta
                title="Search Jobs"
                description="Browse thousands of AI-matched job listings tailored to your skills and preferences."
            />
            {/* Header / Search */}
            <div className={styles.searchHeader}>
                <div className="container">
                    <h1 className={styles.title}>Find Your Next Dream Job</h1>
                    <div className={styles.searchBar}>
                        <div className={styles.inputGroup}>
                            <Search className={styles.icon} />
                            <input type="text" placeholder="Job title, keywords, or company" />
                        </div>
                        <div className={styles.divider}></div>
                        <div className={styles.inputGroup}>
                            <MapPin className={styles.icon} />
                            <input type="text" placeholder="City, state, or zip" />
                        </div>
                        <button className="btn btn-primary">Search</button>
                    </div>
                </div>
            </div>

            <div className={`container ${styles.layout}`}>
                <JobFilters />
                <main className={styles.results}>
                    <div className={styles.resultsHeader}>
                        <h2>Showing 432 Jobs</h2>
                        <select className={styles.sortSelect}>
                            <option>Sort by: Relevant</option>
                            <option>Sort by: Newest</option>
                            <option>Sort by: Salary</option>
                        </select>
                    </div>
                    {/* Reusing the grid style but this would typically be a separate JobCard list */}
                    <LatestJobs />

                    <div className={styles.pagination}>
                        <button className={styles.pageBtn}>Previous</button>
                        <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
                        <button className={styles.pageBtn}>2</button>
                        <button className={styles.pageBtn}>3</button>
                        <button className={styles.pageBtn}>Next</button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Jobs;
