import { useState, useEffect } from "react";
import "./footer.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faSnapchat,
  faDiscord,
} from "@fortawesome/free-brands-svg-icons";

const logo = `${import.meta.env.BASE_URL}logoSmall.webp`;

export default function Footer() {
  const [seoOpen, setSeoOpen] = useState(false);
  const [apiState, setApiState] = useState({
    loading: true,
    error: false,
    data: undefined,
  });

  useEffect(() => {
    fetch("https://api-hf41.onrender.com/api/businessInfo")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Erreur lors du chargement des PC");
        }
        return res.json();
      })
      .then((data) => {
        setApiState({
          loading: false,
          error: false,
          data,
        });
      })
      .catch((error) => {
        setApiState({
          loading: false,
          error: true,
          data: undefined,
        });
        console.error(error);
      });
  }, []);

  let content = null;

  if (apiState.loading) {
    content = <p>Chargement des PC...</p>;
  } else if (apiState.error) {
    content = <p>Une erreur est survenue lors du chargement des PC.</p>;
  } else if (!apiState.data?.length) {
    content = <p>Aucun PC disponible pour le moment.</p>;
  }

  return (
    <footer id="footer">
      <div className="newsletter">
        <div>
          <h3>Ne rate aucun événement</h3>
          <p>Inscris-toi à la newsletter pour ne rien manquer.</p>
          <p>
            Tournois, soirées à thème et sorties de cartes - directement dans ta
            boîte mail.
          </p>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="newsletter-email" className="visually-hidden">
            Adresse e-mail
          </label>

          <input
            type="email"
            id="newsletter-email"
            placeholder="ton@email"
            required
          />

          <button type="submit" className="btn btn-NL">
            S'inscrire
          </button>
        </form>
      </div>

      <div className="footer-grid">
        <div className="footer-col footer-brand">
          <Link to="/" className="nav-logo">
            <img
              className="logo-footer"
              src={logo}
              alt="6 Ber Corp"
              width="120"
              height="114"
            />
          </Link>

          <p>
            Le bar TCG où cartes, consoles et PC se retrouvent autour d'un bon
            verre.
          </p>

          <div className="footer-social-links">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/6ber.corp/"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>

            <a
              href="https://www.snapchat.com/add/jazouk1996"
              aria-label="Snapchat"
            >
              <FontAwesomeIcon icon={faSnapchat} />
            </a>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://discord.gg/d2Qqt22ne"
              aria-label="Discord"
            >
              <FontAwesomeIcon icon={faDiscord} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Zones</h4>

          <ul>
            <li>
              <Link to="/shop">Boutique</Link>
            </li>
            <li>
              <Link to="/bar">Bar</Link>
            </li>
            <li>
              <Link to="/console">PlayStation</Link>
            </li>
            <li>
              <Link to="/computer">Ordinateurs</Link>
            </li>
            <li>
              <Link to="/event">Événements</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Tools and parts</h4>

          <ul>
            <li>Authorisations</li>

            <li className="seo-item">
              <button
                type="button"
                onClick={() => setSeoOpen((prev) => !prev)}
                aria-expanded={seoOpen}
              >
                Nos recommandations
              </button>

              {seoOpen && (
                <div className="seo-links">
                  <a
                    className="seo-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.motcha-barista.be/"
                  >
                    Motcha-Barista
                  </a>
                </div>
              )}
            </li>
          </ul>
        </div>

        <div className="footer-col footer-col-prat">
          <h4>Pratique</h4>

          <ul>
            <li>{apiState.data?.openHoursCut}</li>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Av.+de+la+Closeraie+22%2F2%2C+4000+Liège&travelmode=driving"
              target="_blank"
              rel="noopener noreferrer"
            >
              <li>
                {apiState.data?.adress?.rue} {apiState.data?.adress?.numero},
                <br />
                {apiState.data?.adress?.cp} {apiState.data?.adress?.ville}
              </li>
            </a>
            <a href={`tel:${apiState.data?.phone}`} className="info-value">
              <li>{apiState.data?.phone}</li>
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=6ber.corp@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <li>{apiState.data?.mail}</li>
            </a>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 6Ber-Corp. Tous droits réservés. Site web créé par{" "}
        <a href="#">Neboria Development</a>
      </div>
    </footer>
  );
}
