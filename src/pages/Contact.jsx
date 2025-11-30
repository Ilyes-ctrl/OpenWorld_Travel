import PageHeader from "../components/PageHeader";
import ContactForm from "../components/ContactForm";
import '../App.css';

export default function Contact() {
  return (
    <div className="contact-page px-4 md:px-16">
      <PageHeader
        title="Contactez OpenWorld Travel"
        subtitle="Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais."
      />

      <ContactForm />
    </div>
  );
}
