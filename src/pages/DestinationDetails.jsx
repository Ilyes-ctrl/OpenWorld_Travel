import { useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import '../App.css';

export default function DestinationDetails() {
  const { country } = useParams();

  // Ici, tu pourras récupérer les données du pays depuis un tableau ou API
  const details = {
    description: `Tout savoir sur les études à ${country}.`,
    requirements: [
      "Formulaire d'inscription",
      "CV et lettres de motivation",
      "Dossier académique complet",
      "Visa étudiant"
    ]
  };

  return (
    <div className="px-4 md:px-16">
      <PageHeader title={`Destination : ${country}`} subtitle={details.description} />

      <section className="max-w-4xl mx-auto py-10 text-gray-700">
        <h3 className="text-2xl font-semibold mb-4">Documents requis</h3>
        <ul className="list-disc list-inside">
          {details.requirements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}