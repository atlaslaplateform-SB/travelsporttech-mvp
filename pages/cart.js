// pages/cart.js
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // Charger le panier depuis localStorage au montage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = JSON.parse(localStorage.getItem("cart") || "[]");
      setCart(saved);
    }
  }, []);

  // Supprimer un item (par index pour permettre doublons)
  function removeItem(index) {
    const copy = [...cart];
    copy.splice(index, 1);
    setCart(copy);
    localStorage.setItem("cart", JSON.stringify(copy));
  }

  // Total du panier
  const total = cart.reduce((s, it) => s + (it.price || 0), 0);

  // Checkout via Stripe
  async function checkout() {
    if (cart.length === 0) {
      alert("Votre panier est vide.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((it) => ({
            name: it.title,
            price: it.price,
            quantity: 1, // PoC simple
          })),
        }),
      });

      const data = await res.json();
      if (data.url) {
        // Redirection vers Stripe Checkout
        window.location.href = data.url;
      } else {
        alert("Erreur lors du paiement.");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur serveur, réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Panier</h1>

      {cart.length === 0 ? (
        <div>
          <p>Votre panier est vide.</p>
          <p>
            <Link href="/">← Retour à la liste des événements</Link>
          </p>
        </div>
      ) : (
        <div>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item, idx) => (
              <li
                key={idx}
                style={{
                  border: "1px solid #eee",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>{item.title}</div>
                  <div style={{ color: "#666", fontSize: 13 }}>
                    {item.price} €
                  </div>
                </div>
                <div>
                  <button
                    onClick={() => removeItem(idx)}
                    style={{
                      padding: "6px 10px",
                      background: "#eee",
                      border: "none",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 12 }}>
            <strong>Total : {total} €</strong>
          </div>

          <div style={{ marginTop: 12 }}>
            <button
              onClick={checkout}
              disabled={loading}
              style={{
                padding: "10px 14px",
                background: loading ? "#999" : "#0070f3",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Redirection vers paiement…" : "Procéder au paiement"}
            </button>
          </div>

          <div style={{ marginTop: 20 }}>
            <Link href="/">← Retour à la liste</Link>
          </div>
        </div>
      )}
    </main>
  );
}
