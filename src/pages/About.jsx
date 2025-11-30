import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <div className="about-page">
  <div className="about-header-card">
    <h1>À propos de OpenWorld Travel</h1>
    <p>Nous accompagnons les étudiants pour réussir leurs études à l’étranger</p>
  </div>

  <section className="about-content">
    <div className="about-main about-card">
      <h3>Qui sommes-nous ?</h3>
      <p>OpenWorld Travel est une agence de voyage spécialisée dans l’accompagnement des étudiants souhaitant étudier à l’étranger.</p>

      <h3>Notre mission</h3>
      <p>Notre mission est de rendre le parcours des étudiants simple et sécurisé, en leur offrant un accompagnement personnalisé et fiable.</p>

      <h3>Nos valeurs</h3>
      <ul>
        <li>Accompagnement personnalisé</li>
        <li>Fiabilité et transparence</li>
        <li>Réussite et épanouissement des étudiants</li>
        <li>Professionnalisme et expertise</li>
      </ul>

      <h3>Notre accompagnement</h3>
      <ul>
        <li>Préparation du dossier</li>
        <li>Traduction et certification des documents</li>
        <li>Suivi jusqu'à l'inscription</li>
      </ul>
    </div>

    <div className="about-sidebar about-card">
      <h3>Nos coordonnées</h3>
      <p>Adresse : Farachati Bouira, Bouira en face du pôle universitaire</p>
      <p>Téléphone : 0554 06 72 51</p>
      <p>Mobile / WhatsApp : +213 554 06 72 51</p>
      <p>E-mail : openworldtravel43@gmail.com</p>
      <p>Instagram : <a href="https://www.instagram.com/open982025" target="_blank" rel="noopener noreferrer">@open982025</a></p>
      <p>Facebook : <a href="https://www.facebook.com/profile.php?id=100070401421731" target="_blank" rel="noopener noreferrer">Openworld travel</a></p>

      <h3>Zone de service</h3>
      <p>Bouira et environs</p>
    </div>
  </section>
</div>

  );
}
