import { Filter } from 'lucide-react';
import styles from './JobFilters.module.css';

const JobFilters = () => {
    return (
        <aside className={styles.filters}>
            <div className={styles.header}>
                <h3>Filters</h3>
                <Filter size={20} />
            </div>

            <div className={styles.group}>
                <h4>Job Type</h4>
                <label><input type="checkbox" /> Full-time</label>
                <label><input type="checkbox" /> Part-time</label>
                <label><input type="checkbox" /> Contract</label>
                <label><input type="checkbox" /> Internship</label>
            </div>

            <div className={styles.group}>
                <h4>Location</h4>
                <label><input type="checkbox" /> Remote</label>
                <label><input type="checkbox" /> On-site</label>
                <label><input type="checkbox" /> Hybrid</label>
            </div>

            <div className={styles.group}>
                <h4>Salary Range</h4>
                <label><input type="radio" name="salary" /> Any</label>
                <label><input type="radio" name="salary" /> $50k - $100k</label>
                <label><input type="radio" name="salary" /> $100k - $150k</label>
                <label><input type="radio" name="salary" /> $150k+</label>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Apply Filters
            </button>
        </aside>
    );
};

export default JobFilters;
