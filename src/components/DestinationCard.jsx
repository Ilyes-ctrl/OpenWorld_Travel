import '../App.css';

export default function DestinationCard({ country, description, imageUrl }) {
  return (
    <div className="destination-card">
      <img src={imageUrl} alt={country} className="destination-image" />
      <h3>{country}</h3>
      <p>{description}</p>
    </div>
  );
}
