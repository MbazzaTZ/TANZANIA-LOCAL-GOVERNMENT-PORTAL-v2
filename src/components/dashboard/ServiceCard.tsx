export default function ServiceCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="glass p-5 hover:bg-white/10 transition rounded-xl cursor-pointer shadow-lg flex flex-col">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold text-gold mb-2">{title}</h3>
      <p className="text-sm text-gray-300 flex-1">{description}</p>
      <button className="mt-4 bg-green-700 hover:bg-green-800 text-white text-sm font-medium py-2 rounded-md">
        Fungua Huduma
      </button>
    </div>
  );
}
