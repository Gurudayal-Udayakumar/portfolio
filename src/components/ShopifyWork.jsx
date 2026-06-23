import { useScrollReveal } from '../hooks/useScrollReveal';
import GridBannerSpotlight from './GridBannerSpotlight';
import ShopifyCard from './ShopifyCard';
import './ShopifyWork.css';

const SITES = [
  {
    index: '01',
    shortName: 'fabricstore',
    name: 'Fabric Store Online',
    domain: 'fabricstoreonline.co.in',
    url: 'https://fabricstoreonline.co.in',
    schemaComment: '// store.fabricstoreonline',
    summary:
      'Built and customized. Cart drawer logic using a pub/sub pattern, minimum quantity enforcement at checkout, custom product template for the Women\'s Shorts collection.',
  },
  {
    index: '02',
    shortName: 'cloudlitots',
    name: 'Cloudlitots',
    domain: 'cloudlitots.com',
    url: 'https://cloudlitots.com',
    schemaComment: '// store.cloudlitots',
    summary:
      'Built and customized. Menu dropdown navigation with collection images, collection banners upgraded from text-only to image-overlay options, Grid Banner deployed.',
  },
  {
    index: '03',
    shortName: 'vososports',
    name: 'Voso Sports',
    domain: 'vososports.com',
    url: 'https://vososports.com',
    schemaComment: '// store.vososports',
    summary: 'Built and customized.',
  },
];

export default function ShopifyWork() {
  const sectionRef = useScrollReveal();

  return (
    <section className="shopify-work section-spacing" id="shopify" ref={sectionRef}>
      <div className="container">
        <p className="shopify-work__comment reveal">
          {'// section.work.shopify'}
        </p>
        <h2 className="shopify-work__heading reveal">
          SHOPIFY<span className="underscore">_</span>WORK
        </h2>

        <GridBannerSpotlight />

        <div className="shopify-work__grid reveal-stagger">
          {SITES.map((site) => (
            <ShopifyCard key={site.domain} {...site} />
          ))}
        </div>
      </div>
    </section>
  );
}
