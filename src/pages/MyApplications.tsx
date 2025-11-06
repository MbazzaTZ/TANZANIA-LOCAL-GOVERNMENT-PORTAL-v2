import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function MyApplications() {
  const [nida, setNida] = useState("");
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [channel, setChannel] = useState<any>(null);

  const fetchApplications = async (nid: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("permits")
      .select("*")
      .eq("applicant_nida", nid)
      .order("created_at", { ascending: false });
    if (!error) setRecords(data || []);
    setLoading(false);
  };

  const handlePayment = async (permitId: number, amount: number) => {
    const paymentRef = "PMT" + Math.floor(Math.random() * 1000000);
    alert(
      `💳 Malipo ya ${amount.toLocaleString()} TZS yamepokelewa.\nRejea ya malipo: ${paymentRef}`
    );

    const { error } = await supabase
      .from("permits")
      .update({
        payment_status: "paid",
        payment_reference: paymentRef,
        receipt_url: `/receipts/${paymentRef}.pdf`,
      })
      .eq("id", permitId);

    if (error) console.error(error);
  };

  // 🔄 Secure realtime connection filtered by citizen's NIDA
  useEffect(() => {
    if (!nida) return;

    // Remove old channel if exists
    if (channel) supabase.removeChannel(channel);

    // Create filtered realtime channel for only this citizen
    const newChannel = supabase
      .channel(`realtime:permits_${nida}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "permits",
          filter: `applicant_nida=eq.${nida}`,
        },
        (payload) => {
          const updated = payload.new;
          if (!updated) return;

          setRecords((prev) => {
            const existing = prev.find((p) => p.id === updated.id);
            if (existing) {
              return prev.map((p) => (p.id === updated.id ? updated : p));
            } else {
              return [updated, ...prev];
            }
          });
        }
      )
      .subscribe((status) => {
        console.log("🔗 Realtime connection:", status);
      });

    setChannel(newChannel);

    return () => {
      if (newChannel) supabase.removeChannel(newChannel);
    };
  }, [nida]);

  return (
    <section className="p-6">
      <h2 className="text-xl font-bold text-gold mb-4">
        Angalia Maombi Yangu (Realtime)
      </h2>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Weka NIDA yako..."
          value={nida}
          onChange={(e) => setNida(e.target.value)}
          className="p-2 rounded-md text-black flex-1"
        />
        <button
          onClick={() => fetchApplications(nida)}
          className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded-lg font-medium"
        >
          Tafuta
        </button>
      </div>

      {loading && <p className="text-gray-400">Inatafuta...</p>}

      <div className="glass p-4 rounded-lg overflow-x-auto">
        {records.length === 0 ? (
          <p className="text-gray-400 text-sm">
            Hakuna ombi lililopatikana kwa NIDA hii.
          </p>
        ) : (
          <table className="min-w-full text-left text-sm text-gray-200">
            <thead>
              <tr className="border-b border-gray-600 text-xs text-gray-300 uppercase">
                <th className="px-2 py-1">Kibali</th>
                <th className="px-2 py-1">Ada</th>
                <th className="px-2 py-1">Hali</th>
                <th className="px-2 py-1">Malipo</th>
                <th className="px-2 py-1">Risiti</th>
                <th className="px-2 py-1">Hati</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id} className="border-b border-gray-700">
                  <td className="px-2 py-1 capitalize">{r.kibali_type}</td>
                  <td className="px-2 py-1">
                    {r.payment_amount
                      ? `${r.payment_amount.toLocaleString()} TZS`
                      : "—"}
                  </td>
                  <td className="px-2 py-1 capitalize">{r.status}</td>
                  <td className="px-2 py-1">
                    {r.payment_status === "paid" ? (
                      <span className="text-green-400 text-xs font-semibold">
                        ✅ Imelipwa
                      </span>
                    ) : r.payment_amount ? (
                      <button
                        onClick={() =>
                          handlePayment(r.id, r.payment_amount || 0)
                        }
                        className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-md text-xs"
                      >
                        💳 Lipa Sasa
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs">
                        Hakuna ada iliyowekwa
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-1">
                    {r.payment_status === "paid" ? (
                      <a
                        href={r.receipt_url || "#"}
                        target="_blank"
                        className="text-gold text-xs underline"
                      >
                        Pakua Risiti
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-2 py-1">
                    {r.document_url ? (
                      <a
                        href={r.document_url}
                        target="_blank"
                        className="text-green-400 underline text-xs"
                      >
                        Pakua Hati
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
