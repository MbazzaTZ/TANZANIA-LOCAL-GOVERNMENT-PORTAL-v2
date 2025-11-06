import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Loader2,
  LogIn,
  User,
  Phone,
  Mail,
  KeyRound,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("NIDA");
  const [idNumber, setIdNumber] = useState("");
  const [mobileOrEmail, setMobileOrEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const verificationMethods = [
    { label: "🪪 NIDA (Kitambulisho cha Taifa)", value: "NIDA" },
    { label: "🛂 Passport (Kwa Wageni)", value: "Passport" },
    { label: "🗳️ Kadi ya Mpiga Kura", value: "VoterID" },
    { label: "🚘 Leseni ya Udereva", value: "DrivingLicense" },
    { label: "🏢 BRELA (Biashara)", value: "BRELA" },
    { label: "💰 TRA TIN (Mlipakodi)", value: "TRA" },
  ];

  const handleVerification = async () => {
    if (!idNumber || !mobileOrEmail) {
      alert("Tafadhali jaza taarifa zote.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setOtpSent(true);
      setLoading(false);
    }, 1500);
  };

  const handleOtpVerify = () => {
    if (otpCode === "123456") {
      navigate("/profile");
    } else {
      alert("OTP si sahihi. Tafadhali jaribu tena.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-3xl bg-white/60 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-blue-100">
        <div className="flex flex-col items-center space-y-4">
          <ShieldCheck className="w-14 h-14 text-blue-700" />
          <h1 className="text-3xl font-bold text-blue-800">
            E-Serikali ya Mtaa
          </h1>
          <p className="text-gray-700">
            Mfumo wa kidigitali wa huduma za serikali za mitaa — jumuishi,
            salama, na rahisi kwa raia wote.
          </p>
          {!showVerification ? (
            <Button
              onClick={() => setShowVerification(true)}
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl shadow-md"
            >
              <LogIn className="mr-2" /> Get Started
            </Button>
          ) : (
            <div className="w-full space-y-5 text-left">
              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  Chagua Aina ya Uhakiki
                </label>
                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80 text-gray-800"
                >
                  {verificationMethods.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  {selectedMethod === "NIDA"
                    ? "Namba ya NIDA"
                    : selectedMethod === "TRA"
                    ? "Namba ya TIN"
                    : "Namba ya Kitambulisho"}
                </label>
                <input
                  type="text"
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="Weka namba hapa..."
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80 text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  Namba ya Simu au Barua Pepe
                </label>
                <input
                  type="text"
                  value={mobileOrEmail}
                  onChange={(e) => setMobileOrEmail(e.target.value)}
                  placeholder="Mfano: +255713000000 au example@email.com"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/80 text-gray-800"
                />
              </div>

              {!otpSent ? (
                <Button
                  onClick={handleVerification}
                  disabled={loading}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" /> Inatuma OTP...
                    </>
                  ) : (
                    "Tuma Msimbo wa Uhakiki (OTP)"
                  )}
                </Button>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-blue-900 mb-2">
                      Weka Msimbo wa Uhakiki (OTP)
                    </label>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="Mfano: 123456"
                      className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white/80 text-gray-800"
                    />
                  </div>
                  <Button
                    onClick={handleOtpVerify}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
                  >
                    Thibitisha OTP
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
