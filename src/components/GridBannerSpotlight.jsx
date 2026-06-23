import './GridBannerSpotlight.css';

const TAGS = ['Liquid', 'Dawn', 'visible_if', 'Dynamic CSS', 'Section Schema'];

export default function GridBannerSpotlight() {
  return (
    <article className="spotlight reveal">
      <div className="spotlight__content">
        <span className="spotlight__index">
          <span className="bracket">[</span>00<span className="bracket">]</span> grid_banner
        </span>
        <span className="spotlight__schema">{'// block.grid_banner'}</span>
        <span className="spotlight__label">Featured Build</span>
        <h3 className="spotlight__title">Grid Banner</h3>
        <p className="spotlight__description">
          A custom Shopify section built once and deployed across multiple live 
          stores — replacing Dawn&rsquo;s default image-with-text, image banner, 
          collection-list, and multi-column sections where the stock layouts 
          couldn&rsquo;t achieve the needed design. Built with Liquid conditional 
          logic, <code>visible_if</code> block settings, and dynamic CSS classes 
          for per-block layout switching between grid, list, and overlay modes.
        </p>
        <div className="spotlight__tags">
          {TAGS.map((tag) => (
            <span key={tag} className="spotlight__tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="spotlight__visual">
        <span className="spotlight__visual-label">
          [ screenshot: grid_banner section ]
        </span>
      </div>
    </article>
  );
}
