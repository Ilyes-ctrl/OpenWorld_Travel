import '../App.css';


export default function CountryBanner({ country, description, imageUrl }) {
  return (
    <div className="country-banner">
      <img src={imageUrl} alt={country} />
      <div className="overlay">
        <h3>{country}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
