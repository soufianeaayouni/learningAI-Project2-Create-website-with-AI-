import Hero from '../components/Home/Hero';
import AIMatching from '../components/Home/AIMatching';
import LatestJobs from '../components/Home/LatestJobs';
import TalentNetwork from '../components/Home/TalentNetwork';
import Meta from '../components/SEO/Meta';

const Home = () => {
    return (
        <>
            <Meta
                title="Find Your Dream Job with AI"
                description="HIR AI connects you with top opportunities using advanced AI matching technology."
            />
            <Hero />
            <AIMatching />
            <LatestJobs />
            <TalentNetwork />
        </>
    );
};
export default Home;
