import './ShopifyCard.css';

export default function ShopifyCard({ index, shortName, name, url, summary, schemaComment, domain }) {
  console.log('Rendering ShopifyCard for', shortName);
  return (
    <article className="shopify-card reveal">
      <span className="shopify-card__index">
        <span className="bracket">[</span>{index}<span className="bracket">]</span> {shortName}
      </span>
      <span className="shopify-card__schema">{schemaComment}</span>
      <img
        src={`/${shortName}.png`}
        alt={`Screenshot of ${name}`}
        className="shopify-card__screenshot"
      />
      <h3 className="shopify-card__name">{name}</h3>
      <p className="shopify-card__summary">{summary}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="shopify-card__link"
      >
        --view
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17L17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </a>
    </article>
  );
}
