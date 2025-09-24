// pages/api/events.js

const MOCK_EVENTS = [
  {
    id: "1",
    title: "Match de Football : Raja vs Wydad",
    date: "2025-10-12",
    city: "Casablanca",
    venue: "Stade Mohammed V",
    price: 35,
    description: "Match spectacle — place standard.",
  },
  {
    id: "2",
    title: "Marathon Urbain - Casablanca",
    date: "2025-11-03",
    city: "Casablanca",
    venue: "Boulevard de la Corniche",
    price: 20,
    description: "Participation au marathon + fan zone.",
  },
  {
    id: "3",
    title: "Tournoi de Rugby International",
    date: "2025-12-05",
    city: "Rabat",
    venue: "Stade Prince Moulay Abdellah",
    price: 50,
    description: "Billet tribune ouest.",
  },
];

export default async function handler(req, res) {
  const { id } = req.query;

  try {
    // Appel à l'API Ticketmaster
    const response = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${process.env.TICKETMASTER_KEY}`
    );
    const data = await response.json();
    const events = data._embedded?.events || MOCK_EVENTS; // fallback vers mock

    // Si un id est fourni, renvoyer un seul événement
    if (id) {
      const ev =
        events.find((e) => e.id === id) || MOCK_EVENTS.find((e) => e.id === id);
      if (!ev) return res.status(404).json({ error: "Événement introuvable" });
      return res.status(200).json(ev);
    }

    // Sinon renvoyer tous les événements
    res.status(200).json(events);
  } catch (error) {
    console.error(error);
    // Fallback sur mock si l'API Ticketmaster échoue
    if (id) {
      const ev = MOCK_EVENTS.find((e) => e.id === id);
      if (!ev) return res.status(404).json({ error: "Événement introuvable" });
      return res.status(200).json(ev);
    }
    res.status(200).json(MOCK_EVENTS);
  }
}
