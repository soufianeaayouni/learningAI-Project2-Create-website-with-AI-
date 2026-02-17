import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Meta = ({ title, description }) => {
    const location = useLocation();

    useEffect(() => {
        document.title = `${title} | HIR AI`;

        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = "description";
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = description;

        // Scroll to top on route change
        window.scrollTo(0, 0);
    }, [title, description, location]);

    return null;
};

export default Meta;
