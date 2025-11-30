import PageHeader from "../components/PageHeader";
import DestinationCard from "../components/DestinationCard";
import CountryBanner from "../components/CountryBanner";
import '../App.css';

const countries = [
  {
    name: "France",
    description: "Des universités prestigieuses et une vie culturelle riche.",
    imageUrl: "/images/france.jpg"
  },
  {
    name: "Italie",
    description: "Études dans des villes historiques et gastronomiques.",
    imageUrl: "/images/italy.jpg"
  },
  {
    name: "Belgique",
    description: "Éducation multilingue et programmes internationaux.",
    imageUrl: "/images/belgium.jpg"
  },
  {
    name: "Allemagne",
    description: "Formations techniques et recherche scientifique avancée.",
    imageUrl: "/images/germany.jpg"
  }
];

export default function Destinations() {
  return (
    <div className="px-4 md:px-16 py-10">
      {/* Page header */}
      <PageHeader 
        title="Destinations d'études" 
        subtitle="Découvrez nos pays partenaires pour vos études à l'étranger" 
      />

      {/* Section pays */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
        {countries.map((c, index) => (
          <DestinationCard
            key={index}
            country={c.name}
            description={c.description}
            imageUrl={c.imageUrl}
          />
        ))}
      </section>
    </div>
  );
}
