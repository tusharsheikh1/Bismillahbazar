import React from 'react';
import { Head, usePage } from '@inertiajs/react';

export default function SEO({ title, description, keywords, image, url }) {
    const { seo } = usePage().props;

    // Merge specific page props with default config
    const metaTitle = title 
        ? `${title}${seo.title_separator}${seo.default_title}` 
        : seo.default_title;
        
    const metaDescription = description || seo.default_description;
    const metaKeywords = keywords || seo.default_keywords;
    const metaImage = image || seo.default_image;
    const metaUrl = url || seo.current_url;

    return (
        <Head>
            <title>{metaTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={metaKeywords} />
            <meta name="author" content={seo.author} />

            {/* Open Graph / Facebook / LinkedIn */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={metaUrl} />
            <meta property="og:title" content={metaTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={metaImage} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={metaUrl} />
            <meta name="twitter:title" content={metaTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />
        </Head>
    );
}