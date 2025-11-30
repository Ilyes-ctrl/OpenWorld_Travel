import '../App.css';

export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-blue-50 py-12 text-center rounded-b-xl shadow-md mb-8">
      <h2 className="text-3xl font-bold mb-2 text-blue-700">{title}</h2>
      {subtitle && <p className="text-lg text-gray-700 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}