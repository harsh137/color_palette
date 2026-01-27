'use client';

import { useEffect, useRef } from 'react';

declare global {
    interface Window {
        adsbygoogle: any[];
    }
}

export default function GoogleAd() {
    const adRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        try {
            // Only load ad if the container is visible (has width)
            // This prevents "No slot size for availableWidth=0" error on mobile where sidebar is hidden
            if (adRef.current && adRef.current.clientWidth > 0) {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }
        } catch (err) {
            console.error('AdSense error:', err);
        }
    }, []);

    return (
        <div ref={adRef} className="w-full sticky top-20 min-h-[600px]">
            <ins
                className="adsbygoogle"
                style={{ display: 'block' }}
                data-ad-client="ca-pub-4241028884516312"
                data-ad-slot="5311975658"
                data-ad-format="auto"
                data-full-width-responsive="true"
            />
        </div>
    );
}
