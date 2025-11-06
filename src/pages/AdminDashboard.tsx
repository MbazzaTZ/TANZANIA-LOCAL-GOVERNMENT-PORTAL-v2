import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import PermitTable from "../components/admin/PermitTable";

export default function AdminDashboard() {
  const [permits, setPermits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPermits();
  }, []);

  const fetchPermits = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("permits")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setPermits(data || []);
    setLoading(false);
  };

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold text-gold mb-4">
        Mfumo wa Vibali - Dashboard ya Watumishi
      </h2>

      {loading ? (
        <p className="text-gray-400">Inapakia vibali...</p>
      ) : (
        <PermitTable permits={permits} onRefresh={fetchPermits} />
      )}
    </section>
  );
}
