import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://careers.beaconlbr.com', lastModified: new Date() },
    { url: 'https://careers.beaconlbr.com/campus-captain', lastModified: new Date() },
  ]
}
