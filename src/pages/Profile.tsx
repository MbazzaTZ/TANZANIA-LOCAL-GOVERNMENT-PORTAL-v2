import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  ShieldCheck,
  Edit3,
  Save,
  XCircle,
  Upload,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  // Hardcoded citizen data
  const [citizen, setCitizen] = useState({
    user_id: "CT-1988-4723-5920",
    full_name: "David Mbazza",
    nida_number: "19880617-33338-00001-29",
    region: "Iringa",
    district: "Iringa Urban",
    ward: "Kihesa",
    marital_status: "Single",
    mobile: "+255713000000",
    email: "david@example.com",
    other_id_type: "TRA TIN",
    other_id_number: "TIN-123456789",
    profile_photo: "https://your-demo-photo-url.jpg",
  });

  const [editMode, setEditMode] = useState(false);
  const [tempCitizen, setTempCitizen] = useState(citizen);

  const handleEdit = () => {
    setTempCitizen(citizen);
    setEditMode(true);
  };

  const handleSave = () => {
    setCitizen(tempCitizen);
    setEditMode(false);
    alert("Taarifa zimehifadhiwa kwa mafanikio!");
  };

  const handleCancel = () => {
    setEditMode(false);
    setTempCitizen(citizen);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setTempCitizen({ ...tempCitizen, profile_photo: previewURL });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center p-4">
      <Card className="w-full max-w-2xl glassmorphism p-6 shadow-xl rounded-2xl border border-blue-100 backdrop-blur-md bg-white/70">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <img
              src={editMode ? tempCitizen.profile_photo : citizen.profile_photo}
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-blue-300 shadow-md object-cover"
            />
            {editMode && (
              <label className="absolute bottom-2 right-2 bg-blue-700 hover:bg-blue-800 text-white p-2 rounded-full cursor-pointer">
                <Upload className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </label>
            )}
          </div>
          <h1 className="text-2xl font-bold text-blue-800">
            {citizen.full_name}
          </h1>
          <p className="text-gray-600 text-sm">User ID: {citizen.user_id}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
          <InfoRow
            icon={<ShieldCheck className="w-5 h-5 text-blue-600" />}
            label="NIDA"
            value={citizen.nida_number}
          />
          <InfoRow
            icon={<MapPin className="w-5 h-5 text-green-600" />}
            label="Mahali"
            value={`${citizen.region}, ${citizen.district}, ${citizen.ward}`}
          />
          <EditableRow
            icon={<User className="w-5 h-5 text-purple-600" />}
            label="Hali ya Ndoa"
            name="marital_status"
            value={tempCitizen.marital_status}
            editMode={editMode}
            onChange={(e) =>
              setTempCitizen({ ...tempCitizen, marital_status: e.target.value })
            }
          />
          <EditableRow
            icon={<Phone className="w-5 h-5 text-teal-600" />}
            label="Simu"
            name="mobile"
            value={tempCitizen.mobile}
            editMode={editMode}
            onChange={(e) =>
              setTempCitizen({ ...tempCitizen, mobile: e.target.value })
            }
          />
          <EditableRow
            icon={<Mail className="w-5 h-5 text-pink-600" />}
            label="Barua pepe"
            name="email"
            value={tempCitizen.email}
            editMode={editMode}
            onChange={(e) =>
              setTempCitizen({ ...tempCitizen, email: e.target.value })
            }
          />
          <InfoRow
            icon={<FileText className="w-5 h-5 text-orange-600" />}
            label={citizen.other_id_type}
            value={citizen.other_id_number}
          />
        </div>

        <div className="mt-8 flex justify-center gap-4">
          {!editMode ? (
            <>
              <Button
                onClick={handleEdit}
                className="bg-blue-700 hover:bg-blue-800 text-white px-6 flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" /> Hariri Taarifa
              </Button>
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-green-600 hover:bg-green-700 text-white px-6"
              >
                Fungua Huduma
              </Button>
              <Button
                onClick={() => navigate("/")}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6"
              >
                Toka
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={handleSave}
                className="bg-green-700 hover:bg-green-800 text-white px-6 flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Hifadhi
              </Button>
              <Button
                onClick={handleCancel}
                className="bg-red-500 hover:bg-red-600 text-white px-6 flex items-center gap-2"
              >
                <XCircle className="w-4 h-4" /> Ghairi
              </Button>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center space-x-2 bg-white/40 p-3 rounded-lg border border-gray-100 shadow-sm">
      {icon}
      <span className="text-gray-800">
        <strong>{label}:</strong> {value}
      </span>
    </div>
  );
}

function EditableRow({
  icon,
  label,
  name,
  value,
  editMode,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  value: string;
  editMode: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}) {
  if (!editMode)
    return (
      <InfoRow icon={icon} label={label} value={value || "—"} />
    );

  return (
    <div className="flex flex-col space-y-2 bg-white/50 p-3 rounded-lg border border-gray-200">
      <label className="text-sm font-semibold text-blue-800 flex items-center gap-2">
        {icon} {label}
      </label>
      {name === "marital_status" ? (
        <select
          value={value}
          onChange={onChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        >
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Divorced">Divorced</option>
          <option value="Widowed">Widowed</option>
        </select>
      ) : (
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      )}
    </div>
  );
}
