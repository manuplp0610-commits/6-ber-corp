import "./productDetails.css";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBoxOpen,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isImageOpen, setIsImageOpen] = useState(false);

  useEffect(() => {
    fetch("https://api-hf41.onrender.com/api/article")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur lors du chargement des produits");
        }

        return response.json();
      })
      .then((data) => {
        const selectedProduct = data.find((item) => item.id === Number(id));

        setProduct(selectedProduct);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <main className="product-details">
        <p className="product-details-message">Chargement du produit...</p>
      </main>
    );
  }

  if (!product) {
    return null;
  }
  console.log("Produit :", product);
  console.log("Condition :", product.condition);
  return (
    <main className="product-details">
      <button
        className="product-details-back"
        onClick={() => navigate("/shop")}
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Retour à la boutique
      </button>

      <section className="product-details-card">
        <div
          className="product-details-image"
          onClick={() => setIsImageOpen(true)}
        >
          <img
            src={
              product.image
                ? `https://api-hf41.onrender.com${product.image}`
                : ""
            }
            alt={product.name}
          />
        </div>

        <div className="product-details-content">
          <p className="product-details-univers">{product.univers}</p>

          <h1>{product.name}</h1>

          <p className="product-details-short-description">
            {product.shortDescription}
          </p>

          <p className="product-details-price">{product.price.toFixed(2)} €</p>

          <div className="product-stock">
            <FontAwesomeIcon icon={faBoxOpen} />

            {product.stock ? (
              <span>Disponible en boutique</span>
            ) : (
              <span>Diponible sur commande</span>
            )}
          </div>

          <div className="product-details-meta">
            <div>
              <span>Catégorie</span>
              <strong>{product.category}</strong>
            </div>

            <div>
              <span>Univers</span>
              <strong>{product.brand}</strong>
            </div>

            <div>
              <span>État</span>
              <strong>{product.condition ? "Neuf" : "Occasion"}</strong>
            </div>
          </div>
        </div>
      </section>

      {isImageOpen && (
        <div className="image-lightbox" onClick={() => setIsImageOpen(false)}>
          <button
            type="button"
            className="image-lightbox-close"
            onClick={() => setIsImageOpen(false)}
            aria-label="Fermer l'image"
          >
            ×
          </button>

          <img
            src={`https://api-hf41.onrender.com${product.image}`}
            alt={product.name}
            className="image-lightbox-img"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <section className="product-description">
        <h2>Description</h2>

        <p>{product.description}</p>
      </section>

      <section className="product-specifications">
        <h2>Caractéristiques</h2>

        <div className="specifications-grid">
          <div>
            <span>Matière</span>
            <strong>{product.material}</strong>
          </div>

          <div>
            <span>Dimensions</span>
            <strong>{product.dimensions}</strong>
          </div>

          <div>
            <span>Poids</span>
            <strong>{product.weight}</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
