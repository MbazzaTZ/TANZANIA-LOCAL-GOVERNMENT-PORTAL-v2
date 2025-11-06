import React from "react";
import PermitRow from "./PermitRow";
import { FileText, RefreshCcw } from "lucide-react";

interface PermitTableProps {
  permits: any[];
  onAction: () => void;
}

const PermitTable: React.FC<PermitTableProps> = ({ permits, onAction }) => {
  return (
    <div className="w-full overflow-x-auto backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl transition-all duration-300">
      {/* ===== HEADER SECTION ===== */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/20 bg-black/20 rounded-t-2xl">
        <div className="flex items-center gap-2 text-yellow-400">
          <FileText className="w-6 h-6" />
          <h2 className="text-lg font-semibold tracking-wide">
            Orodha ya Maombi ya Vibali
          </h2>
        </div>

        <button
          onClick={onAction}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow transition-all"
        >
          <RefreshCcw className="w-4 h-4" />
          Onyesha Upya
        </button>
      </div>

      {/* ===== TABLE CONTENT ===== */}
      <table className="min-w-full text-sm text-gray-200">
        <thead className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wide text-gray-300">
          <tr>
            <th className="px-4 py-3 text-left">#</th>
            <th className="px-4 py-3 text-left">Aina ya Kibali</th>
            <th className="px-4 py-3 text-left">Maelezo</th>
            <th className="px-4 py-3 text-center">Hali</th>
            <th className="px-4 py-3 text-center">Hatua</th>
          </tr>
        </thead>

        <tbody>
          {permits && permits.length > 0 ? (
            permits.map((permit, i) => (
              <PermitRow key={permit.id || i} permit={permit} onAction={onAction} />
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className="text-center py-10 text-gray-400 italic bg-black/10 rounded-b-2xl"
              >
                Hakuna maombi yaliyopokelewa kwa sasa.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ===== FOOTER SECTION ===== */}
      <div className="text-xs text-gray-400 border-t border-white/10 px-6 py-3 bg-black/10 rounded-b-2xl text-center">
        Mfumo wa Huduma Mtandaoni —{" "}
        <span className="text-yellow-400">E-Serikali ya Mtaa</span> | Serikali za Mitaa
      </div>
    </div>
  );
};

export default PermitTable;
