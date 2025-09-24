import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      {/* Logo du projet (tu peux mettre ton propre logo dans /public plus tard) */}
      <Image
        src="/next.svg"
        alt="TravelSportTech Logo"
        width={120}
        height={40}
        className="mb-8"
      />

      {/* Titre principal */}
      <h1 className="text-3xl sm:text-5xl font-bold mb-4 text-center">
        Bienvenue sur <span className="text-blue-600">TravelSportTech 🚀</span>
      </h1>

      {/* Petit texte d’accueil */}
      <p className="text-gray-600 text-center max-w-xl mb-8">
        La plateforme qui connecte sport, hébergement et expérience locale.
        Retrouvez vos bons plans voyage et événements sportifs au même endroit.
      </p>

      {/* Bouton d’action */}
      <a
        href="#"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition-colors"
      >
        Découvrir les événements
      </a>
    </main>
  );
}
