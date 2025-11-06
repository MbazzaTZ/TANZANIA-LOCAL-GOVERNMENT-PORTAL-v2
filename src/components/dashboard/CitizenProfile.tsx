import React from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  BadgeCheck,
  IdCard,
  Building2,
  Shield,
} from "lucide-react";

interface CitizenProfileProps {
  citizen: {
    full_name: string;
    nida_number: string;
    region: string;
    district: string;
    ward: string;
    marital_status?: string;
    mobile_number?: string;
    email?: string;
    other_id_type?: string;
    other_id_number?: string;
    profile_photo?: string;
  };
}

const CitizenProfile: React.FC<CitizenProfileProps> = ({ citizen }) => {
  return (
    <div className="max-w-2xl w-full mx-auto mt-10 p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-white">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Profile Photo */}
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-yellow-400 shadow-lg flex-shrink-0">
          {citizen.profile_photo ? (
            <img
              src={citizen.profile_photo}
              alt="Citizen"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-white/10 text-yellow-400">
              <User className="w-12 h-12" />
            </div>
          )}
        </div>

        {/* Personal Info */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-1">
            {citizen.full_name}
          </h2>
          <p className="text-gray-300 text-sm mb-3">
            {citizen.marital_status
              ? `Hali ya ndoa: ${citizen.marital_status}`
              : "Hali ya ndoa: Haijawekwa"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-200">
            <div className="flex items-center gap-2">
              <IdCard className="w-4 h-4 text-yellow-400" />
              <span>
                <strong>NIDA:</strong> {citizen.nida_number}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-yellow-400" />
              <span>
                {citizen.ward}, {citizen.district}, {citizen.region}
              </span>
            </div>
            {citizen.mobile_number && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-yellow-400" />
                <span>{citizen.mobile_number}</span>
              </div>
            )}
            {citizen.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-yellow-400" />
                <span>{citizen.email}</span>
              </div>
            )}
          </div>

          {citizen.other_id_type && (
            <div className="mt-3 flex items-center gap-2 text-sm text-gray-200">
              <Shield className="w-4 h-4 text-yellow-400" />
              <span>
                <strong>{citizen.other_id_type}:</strong>{" "}
                {citizen.other_id_number || "—"}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 text-center border-t border-white/10 pt-4">
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 mx-auto">
          <BadgeCheck className="w-4 h-4" />
          Imethibitishwa na NIDA
        </button>
      </div>
    </div>
  );
};

export default CitizenProfile;
