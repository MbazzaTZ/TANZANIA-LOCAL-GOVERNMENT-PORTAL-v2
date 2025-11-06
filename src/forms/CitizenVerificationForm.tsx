import { useState } from "react";

export default function CitizenVerificationForm() {
  const [nida, setNida] = useState("");
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    if (nida.trim().length === 20) {
      setVerified(true);
    } else {
      alert("Tafadhali weka namba sahihi ya NIDA (tarakimu 20)");
    }
  };

  return (
    <div className="glass p-8 max-w-md mx-auto mt-10">
      <h2 className="text-xl font-semibold text-gold mb-4">
        Uhakiki wa Mtu (NIDA)
      </h2>
      <input
        type="text"
        placeholder="Weka Namba ya NIDA"
        className="w-full p-3 rounded-md text-black mb-4"
        value={nida}
        onChange={(e) => setNida(e.target.value)}
      />
      <button
        onClick={handleVerify}
        className="bg-green-700 hover:bg-green-800 px-6 py-2 rounded-lg font-semibold"
      >
        Hakiki
      </button>

      {verified && (
        <p className="mt-4 text-green-400 font-medium">
          ✅ Uhakiki umefaulu! Unaweza kuendelea na huduma.
        </p>
      )}
    </div>
  );
}
