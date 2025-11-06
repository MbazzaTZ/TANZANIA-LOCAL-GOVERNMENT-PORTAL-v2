import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function PermitRequestForm() {
  const [nida, setNida] = useState("");
  const [kibaliType, setKibaliType] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kibaliType || nida.length !== 20) {
      alert("Tafadhali jaza namba sahihi ya NIDA na chagua aina ya kibali.");
      return;
    }

    setStatus("sending");
    const { error } = await supabase.from("permits").insert([
      {
        applicant_nida: nida,
        kibali_type: kibaliType,
        description: details,
      },
    ]);

    if (error) {
      console.error(error);
      setStatus("error");
    } else {
      setStatus("sent");
      setNida("");
      setKibaliType("");
      setDetails("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass p-8 max-w-lg mx-auto mt-10 flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold text-gold mb-2">
        Fomu ya Ombi la Kibali
      </h2>

      <label className="text-sm text-gray-300 font-medium">Namba ya NIDA</label>
      <input
        type="text"
        placeholder="Weka namba ya NIDA (tarakimu 20)"
        className="p-3 rounded-md text-black"
        value={nida}
        onChange={(e) => setNida(e.target.value)}
        required
      />

      <label className="text-sm text-gray-300 font-medium">
        Aina ya Kibali
      </label>
      <select
        className="p-3 rounded-md text-black"
        value={kibaliType}
        onChange={(e) => setKibaliType(e.target.value)}
        required
      >
        <option value="">-- Chagua aina ya Kibali --</option>
        <option value="ujenzi">Kibali cha Ujenzi</option>
        <option value="sherehe">Kibali cha Sherehe</option>
        <option value="mazishi">Kibali cha Mazishi</option>
        <option value="usafi">Kibali cha Usafi na Mazingira</option>
        <option value="usafirishaji">Kibali cha Usafirishaji</option>
        <option value="mikutano">Kibali cha Mikutano</option>
        <option value="siasa">Kibali cha Siasa</option>
        <option value="michezo">Kibali cha Michezo</option>
      </select>

      <label className="text-sm text-gray-300 font-medium">
        Maelezo ya Ombi
      </label>
      <textarea
        placeholder="Andika maelezo ya ziada..."
        className="p-3 rounded-md text-black min-h-[100px]"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      ></textarea>

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-green-700 hover:bg-green-800 px-6 py-2 rounded-lg font-semibold"
      >
        {status === "sending" ? "Inatuma..." : "Tuma Ombi"}
      </button>

      {status === "sent" && (
        <p className="mt-3 text-green-400 font-medium">
          ✅ Ombi lako limewasilishwa kwa mafanikio!
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-red-400 font-medium">
          ❌ Kuna tatizo katika kuwasilisha ombi. Tafadhali jaribu tena.
        </p>
      )}
    </form>
  );
}
