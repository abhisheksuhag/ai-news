import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, image, url, type = 'website' }) => {
    const siteTitle = 'Zolulu';
    const defaultDescription = 'Decoding the Intelligence of Tomorrow. In-depth analysis on AI, Robotics, and the future of humanity.';
    const defaultImage = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=2565';
    const siteUrl = 'https://zolulu.com'; 

    return (
        <Helmet>
            <title>{title ? `${title} | ${siteTitle}` : `${siteTitle} - Future Tech News`}</title>
            <meta name="description" content={description || defaultDescription} />
            <link rel="canonical" href={url ? `${siteUrl}${url}` : siteUrl} />

            <meta property="og:type" content={type} />
            <meta property="og:url" content={url ? `${siteUrl}${url}` : siteUrl} />
            <meta property="og:title" content={title || siteTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={image || defaultImage} />

            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url ? `${siteUrl}${url}` : siteUrl} />
            <meta property="twitter:title" content={title || siteTitle} />
            <meta property="twitter:description" content={description || defaultDescription} />
            <meta property="twitter:image" content={image || defaultImage} />
        </Helmet>
    );
};

export default SEO;
