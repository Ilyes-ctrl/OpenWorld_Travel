import './App.css';
export default function Testimonials({ testimonials }) {
  return (
    <section className="py-16 bg-gray-50">
      <h3 className="text-3xl font-bold text-center mb-10">Témoignages d'étudiants</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((t, index) => (
          <div key={index} className="p-6 bg-white rounded-xl shadow hover:shadow-2xl transition">
            <p className="text-gray-700 mb-4">"{t.message}"</p>
            <p className="font-semibold">- {t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}