import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import styles from './TalentNetwork.module.css';

const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Product Designer @ Stripe",
        text: "HIR AI matched me with a role that perfectly aligned with my creative goals. The process was seamless.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80"
    },
    {
        id: 2,
        name: "David Chen",
        role: "Senior Engineer @ Netflix",
        text: "I was skeptical about AI matching, but the accuracy was impressive. I found my dream job in 3 days.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80"
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        role: "Data Scientist @ Spotify",
        text: "The platform highlighted skills I didn't even know were valuable. Highly recommend for tech professionals.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80"
    }
];

const TalentNetwork = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Join Our Talent Network</h2>
                    <p className={styles.subtitle}>Trusted by top professionals and industry leaders.</p>
                </div>

                <div className={styles.grid}>
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Quote className={styles.icon} size={32} />
                            <p className={styles.text}>"{item.text}"</p>
                            <div className={styles.author}>
                                <img src={item.image} alt={item.name} className={styles.avatar} />
                                <div className={styles.info}>
                                    <div className={styles.name}>{item.name}</div>
                                    <div className={styles.role}>{item.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <h3>Ready to find your next role?</h3>
                    <button className="btn btn-primary">Join Talent Network</button>
                </div>
            </div>
        </section>
    );
};

export default TalentNetwork;
