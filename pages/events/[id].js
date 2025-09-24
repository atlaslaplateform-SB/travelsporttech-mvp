// pages/events/[id].js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function EventPage() {
  const router = useRouter();
  const { id } = router.query;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/events?id=${id}`)
      .then((r) => r.json())
      .then(setEvent)
      .catch((err) => {
        console.error(err);
        setEvent(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  function addToCart() {
    if (!event || adding) return;
    setAdding(true);

    if (typeof window !== "undefined") {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      cart.push({ id: event.id, title: event.title, price: event.price });
      localStorage.setItem("cart", JSON.stringify(cart));
      router.push("/cart");
    }
  }

  if (loading) return <div style={{ padding: 20 }}>Chargement…</div>;
  if (!event)
    return (
      <main style={{ padding: 20 }}>
        <p>Événement introuvable.</p>
        <p>
          <Link href="/">← Retour</Link>
        </p>
      </main>
    );

  return (
    <main style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>{event.title}</h1>
      <p style={{ color: "#666" }}>
        {event.date} • {event.city} • {event.venue}
      </p>

      <p style={{ marginTop: 12 }}>{event.description}</p>
      <p>
        <strong>{event.price} €</strong>
      </p>

      <button
        onClick={addToCart}
        disabled={adding}
        style={{
          padding: "10px 14px",
          marginTop: 10,
          background: adding ? "#999" : "#0070f3",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: adding ? "not-allowed" : "pointer",
        }}
      >
        {adding ? "Ajout en cours…" : "Réserver"}
      </button>

      <div style={{ marginTop: 24 }}>
        <Link href="/">← Retour à la liste</Link>
      </div>
    </main>
  );
}
