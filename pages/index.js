// pages/index.js
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

// Définition des styles pour la page
const styles = {
  main: {
    padding: 20,
    fontFamily: "Arial, sans-serif",
  },
  article: {
    border: "1px solid #ddd",
    padding: 12,
    borderRadius: 8,
  },
  button: {
    marginTop: 8,
    padding: "6px 12px",
    backgroundColor: "#0070f3",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};

/**
 * Composant principal de la page d'accueil
 */
export default function Home() {
  // État pour stocker les événements
  const [events, setEvents] = useState([]);
  // État pour stocker les erreurs
  const [error, setError] = useState(null);
  // Router pour la navigation
  const router = useRouter();

  /**
   * Effet pour récupérer les événements au montage du composant
   */
  useEffect(() => {
    // Requête pour récupérer les événements
    fetch("/api/events")
      .then((r) => r.json())
      .then(setEvents)
      .catch((error) => {
        // Gestion des erreurs
        console.error("Erreur lors de la récupération des événements :", error);
        setError("Erreur lors de la récupération des événements");
      });
  }, []);

  /**
   * Fonction pour ajouter un événement au panier
   * @param {object} event - Événement à ajouter au panier
   */
  const addToCart = (event) => {
    // Récupération du panier dans le localStorage
    let cart = JSON.parse(localStorage.getItem("cart") || "[]") ?? [];
    // Ajout de l'événement au panier
    cart.push({
      id: event.id,
      title: event.title || event.name,
      price: event.price || 50, // fallback si pas de prix
    });
    // Sauvegarde du panier dans le localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    // Redirection vers la page du panier
    router.push("/cart");
  };

  return (
    // Conteneur principal de la page
    <main style={styles.main}>
      <h1>Découvrir les événements sportifs</h1>

      {/* Affichage des erreurs */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Liste des événements */}
      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        {events.map((ev) => (
          // Article pour chaque événement
          <article key={ev.id} style={styles.article}>
            {/* Lien vers la page détail de l'événement */}
            <Link href={`/events/${ev.id}`} legacyBehavior>
              <a
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "block",
                }}
              >
                <h2>{ev.title || ev.name}</h2>
                <p style={{ color: "#666" }}>
                  {ev.date || ev.dates?.start?.localDate} • {ev.city} •{" "}
                  {ev.venue}
                </p>
                <p>{ev.description}</p>
                <p>
                  <strong>{ev.price || 50} €</strong>
                </p>
                <div style={{ marginTop: 8, color: "#0070f3" }}>
                  Voir l’événement →
                </div>
              </a>
            </Link>

            {/* Bouton Réserver directement */}
            <button style={styles.button} onClick={() => addToCart(ev)}>
              Réserver
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
