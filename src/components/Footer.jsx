import '../App.css';
import facebookIcon from '../assets/icons/facebook.png';
import instagramIcon from '../assets/icons/instagram.png';
import whatsappIcon from '../assets/icons/whatsapp.png';

export default function Footer() {
  return (
    <footer className="footer-card">
      <p className="footer-slogan">Explorez le monde avec OpenWorld Travel !</p>

      <p>Email : <a href="mailto:openworldtravel43@gmail.com">openworldtravel43@gmail.com</a></p>
      <p>Téléphone : <a href="tel:+213554067251">0554 06 72 51</a></p>

      <div className="footer-socials">
        <a href="https://www.facebook.com/profile.php?id=100070401421731" target="_blank" rel="noopener noreferrer">
          <img src={facebookIcon} alt="Facebook" />
        </a>
        <a href="https://www.instagram.com/open982025" target="_blank" rel="noopener noreferrer">
          <img src={instagramIcon} alt="Instagram" />
        </a>
        <a href="https://wa.me/213554067251" target="_blank" rel="noopener noreferrer">
          <img src={whatsappIcon} alt="WhatsApp" />
        </a>
      </div>

      <p className="footer-rights">© 2025 OpenWorld Travel. Tous droits réservés.</p>
    </footer>
  );
}
