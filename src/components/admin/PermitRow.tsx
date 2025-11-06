import React, { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import {
  CheckCircle,
  XCircle,
  PhoneCall,
  AlertTriangle,
  Loader2,
} from "lucide-react";

interface PermitRowProps {
  permit: any;
  onAction: () => void;
}

const PermitRow: React.FC<PermitRowProps> = ({ permit, onAction }) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(permit.status || "pending");
  const [reason, setReason] = useState("");
  const [escalateDept, setEscalateDept] = useState("");

  const handleAction = async (newStatus: string) => {
    setLoading(true);
    try {
      const updateData: any = { status: newStatus };

      if (newStatus === "rejected") updateData.rejection_reason = reason;
      if (newStatus === "escalated") updateData.escalation_dept = escalateDept;

      const { error } = await supabase
        .from("permits")
        .update(updateData)
        .eq("id", permit.id);

      if (error) {
        console.error("❌ Error updating permit:", error.message);
      } else {
        setStatus(newStatus);
        onAction();
      }
    } catch (err) {
      console.error("❌ Unexpected error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr className="border-b border-white/10 hover:bg-white/5 transition-all duration-200">
      {/* ===== Permit Index + Info ===== */}
      <td className="px-4 py-3 text-gray-200">{permit.id || "—"}</td>
      <td className="px-4 py-3 capitalize font-semibold text-yellow-400">
        {permit.type || "—"}
      </td>
      <td className="px-4 py-3 text-gray-300">
        {permit.details?.description || "Hakuna maelezo"}
      </td>

      {/* ===== Status Column ===== */}
      <td className="px-4 py-3 text-center">
        <span
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
            status === "approved"
              ? "bg-green-600/40 text-green-300 border border-green-400/40"
              : status === "rejected"
              ? "bg-red-600/40 text-red-300 border border-red-400/40"
              : status === "pending"
              ? "bg-yellow-600/40 text-yellow-300 border border-yellow-400/40"
              : status === "escalated"
              ? "bg-blue-600/40 text-blue-300 border border-blue-400/40"
              : "bg-gray-600/40 text-gray-300 border border-gray-400/40"
          }`}
        >
          {status}
        </span>
      </td>

      {/* ===== Actions ===== */}
      <td className="px-4 py-3 text-center space-y-3">
        {loading ? (
          <Loader2 className="animate-spin text-yellow-400 mx-auto" />
        ) : (
          <div className="flex flex-wrap justify-center gap-2">
            {/* Approve */}
            <button
              onClick={() => handleAction("approved")}
              className="flex items-center gap-1 px-3 py-1 bg-green-600 hover:bg-green-700 rounded-md text-white text-xs font-medium transition-all"
            >
              <CheckCircle className="w-4 h-4" /> Idhinisha
            </button>

            {/* Reject */}
            <button
              onClick={() => handleAction("rejected")}
              className="flex items-center gap-1 px-3 py-1 bg-red-600 hover:bg-red-700 rounded-md text-white text-xs font-medium transition-all"
            >
              <XCircle className="w-4 h-4" /> Kataa
            </button>

            {/* Call to Office */}
            <button
              onClick={() => handleAction("call_to_office")}
              className="flex items-center gap-1 px-3 py-1 bg-yellow-600 hover:bg-yellow-700 rounded-md text-white text-xs font-medium transition-all"
            >
              <PhoneCall className="w-4 h-4" /> Wito Ofisini
            </button>

            {/* Escalate */}
            <button
              onClick={() => handleAction("escalated")}
              className="flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-md text-white text-xs font-medium transition-all"
            >
              <AlertTriangle className="w-4 h-4" /> Peleka Idara
            </button>
          </div>
        )}

        {/* ===== Conditional Fields ===== */}
        {status === "rejected" && (
          <div className="mt-2">
            <textarea
              placeholder="Andika sababu ya kukataa..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full text-xs bg-white/10 border border-white/20 rounded-md text-white px-2 py-1"
            />
          </div>
        )}

        {status === "escalated" && (
          <div className="mt-2">
            <select
              value={escalateDept}
              onChange={(e) => setEscalateDept(e.target.value)}
              className="w-full text-xs bg-white/10 border border-white/20 rounded-md text-white px-2 py-1"
            >
              <option value="">Chagua Idara...</option>
              <option value="Health">Afya</option>
              <option value="Fire and Rescue">Zimamoto</option>
              <option value="Police">Polisi</option>
              <option value="Court">Mahakama</option>
              <option value="Migration">Uhamiaji</option>
            </select>
          </div>
        )}
      </td>
    </tr>
  );
};

export default PermitRow;
