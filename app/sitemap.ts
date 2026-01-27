import type { MetadataRoute } from 'next'
import { PALETTES } from '../data/palettes';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: 'https://colorspalette.in',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: 'https://colorspalette.in/about',
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: 'https://colorspalette.in/random',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: 'https://colorspalette.in/popular',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        {
            url: 'https://colorspalette.in/tag/pastel',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.5,
        },
    ]
}