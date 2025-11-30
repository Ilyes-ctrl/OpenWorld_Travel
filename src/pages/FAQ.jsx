import '../App.css';

const faqs = [
  {
    question: "Comment se déroule le processus Campus France ?",
    answer: "Nous vous guidons étape par étape pour votre inscription et la soumission de votre dossier Campus France."
  },
  {
    question: "Quels sont les délais pour l'obtention du visa étudiant ?",
    answer: "Les délais varient selon le pays, mais nous vous aidons à préparer tous les documents à l'avance pour accélérer le processus."
  },
  {
    question: "Peut-on étudier en Italie sans certificat CILS ?",
    answer: "Nous vous conseillons sur les alternatives et les certifications reconnues pour chaque université italienne."
  },
  {
    question: "Fournissez-vous un accompagnement pour le logement ?",
    answer: "Oui, nous aidons les étudiants à trouver un logement sûr et adapté à proximité des universités."
  }
];

export default function FAQ() {
  return (
    <div className="px-4 md:px-16 py-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Questions fréquentes</h2>
      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b pb-4">
            <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
            <p className="text-gray-700">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}