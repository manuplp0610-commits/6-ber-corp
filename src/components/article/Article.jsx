import "./article.css";

import { Link } from "react-router-dom";

export default function Article({ article = {} }) {
  return (
    <Link
      to={`/shop/${article.id}`}
      className="article-link"
      aria-label={`Voir les détails de ${article.name}`}
    >
      <article className="article-card">
        <div className="article-image-container">
          {article.image ? (
            <img
              src={`https://api-hf41.onrender.com${article.image}`}
              alt={article.name}
              className="article-image"
              loading="lazy"
            />
          ) : (
            <p>Image indisponible</p>
          )}
        </div>

        <div className="article-info">
          <div className="article-meta">
            <span>{article.brand}</span>
            <span>{article.category}</span>
          </div>

          <h3 className="article-name">{article.name}</h3>

          <div className="article-price-row">
            <p className="article-price">{article.price} €</p>
            {article.stock > 0 && (
              <span className="article-badge">En stock</span>
            )}
          </div>

          <p className="article-description">{article.description}</p>

          <div className="article-footer">
            <span className="article-location">
              <span className="location-dot"></span>
              Vente sur place uniquement
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
