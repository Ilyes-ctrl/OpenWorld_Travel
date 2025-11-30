import PageHeader from "../components/PageHeader";
import ServiceCard from "../components/ServiceCard";
import '../App.css';


const services = [
  {
    title: "Préparation du dossier Campus France",
    description: "Nous vous guidons pour compléter votre dossier et maximiser vos chances d'admission.",
    icon: "📄"
  },
  {
    title: "Demande de visa",
    description: "Assistance complète pour l'obtention de votre visa étudiant.",
    icon: "🛂"
  },
  {
    title: "Choix des universités",
    description: "Nous vous aidons à sélectionner les universités et formations adaptées à votre profil.",
    icon: "🏫"
  },
  {
    title: "Hébergement et accueil",
    description: "Nous vous accompagnons pour trouver un logement sûr et adapté.",
    icon: "🏠"
  },
  {
    title: "Suivi après l'arrivée",
    description: "Nous restons à vos côtés pour assurer votre intégration et suivi académique.",
    icon: "🧳"
  }
];

export default function Services() {
  return (
    <div className="px-4 md:px-16">
      <PageHeader title="Nos Services" subtitle="Découvrez tous les services proposés par OpenWorld Travel" />

      <section className="max-w-6xl mx-auto py-10 px-4 md:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {services.map((s, index) => (
    <ServiceCard 
      key={index} 
      title={s.title} 
      description={s.description} 
      icon={s.icon} 
    />
        ))}
      </section>
    </div>
  );
}