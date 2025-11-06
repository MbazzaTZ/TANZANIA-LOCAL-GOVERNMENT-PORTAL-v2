export default function Header() {
  return (
    <header className="glass p-4 flex justify-between items-center shadow-lg m-4">
      <h1 className="text-xl md:text-2xl font-bold text-gold">
  E-Serikali ya Mtaa
</h1>

      <nav className="space-x-4 hidden md:flex text-sm">
        <a href="#" className="hover:text-gold transition">Home</a>
        <a href="#" className="hover:text-gold transition">Services</a>
        <a href="#" className="hover:text-gold transition">Payments</a>
        <a href="#" className="hover:text-gold transition">Dashboard</a>
        <a href="#" className="hover:text-gold transition">Contact</a>
      </nav>
      <button className="md:hidden bg-green-600 px-3 py-2 rounded-lg">
        ☰
      </button>
    </header>
  );
}
