import React, { useState } from "react";
import {
  FileText,
  FileCheck,
  ScrollText,
  Landmark,
  Receipt,
  Building2,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // Mock citizen applications
  const mockApplications = [
    {
      id: "APP-001",
      type: "Cheti cha Makazi",
      date: "2025-11-01",
      status: "Approved",
      remarks: "Cheti kimeidhinishwa na Mtaa wa Kihesa",
    },
    {
      id: "APP-002",
      type: "Kibali cha Ujenzi",
      date: "2025-11-03",
      status: "Pending",
      remarks: "Inasubiri uhakiki wa idara ya mipango miji",
    },
    {
      id: "APP-003",
      type: "Barua ya Utambulisho",
      date: "2025-11-04",
      status: "Rejected",
      remarks: "Maelezo hayajakamilika",
    },
    {
      id: "APP-004",
      type: "Kibali cha Biashara",
      date: "2025-11-05",
      status: "Escalated",
      remarks: "Limepelekwa idara ya biashara kwa uhakiki zaidi",
    },
  ];

  const filteredApps = mockApplications.filter((a) =>
    a.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Define available services and routes
  const services = [
    {
      name: "Cheti cha Makazi",
      path: "/huduma/cheti-makazi",
      icon: <FileText className="w-10 h-10 text-yellow-400" />,
      desc: "Omba cheti cha makazi kwa uthibitisho wa eneo lako la makazi.",
    },
    {
      name: "Barua ya Utambulisho",
      path: "/huduma/barua-utambulisho",
      icon: <ScrollText className="w-10 h-10 text-green-400" />,
      desc: "Omba barua ya utambulisho kutoka kwa ofisi ya serikali ya mtaa.",
    },
    {
      name: "Vibali",
      path: "/huduma/vibali",
      icon: <FileCheck className="w-10 h-10 text-blue-400" />,
      desc: "Omba kibali cha ujenzi, sherehe, usafi, mikutano au michezo.",
    },
    {
      name: "Huduma za Sheria",
      path: "/huduma/sheria",
      icon: <Landmark className="w-10 h-10 text-red-400" />,
      desc: "Huduma zinazohusiana na ushauri wa kisheria na nyaraka rasmi.",
    },
    {
      name: "Malipo na Risiti",
      path: "/huduma/malipo",
      icon: <Receipt className="w-10 h-10 text-teal-400" />,
      desc: "Fanya malipo salama mtandaoni na upokee risiti kiotomatiki.",
    },
    {
      name: "Kibali cha Biashara Maalum",
      path: "/huduma/biashara",
      icon: <Building2 className="w-10 h-10 text-orange-400" />,
      desc: "Omba kibali maalum cha biashara kwa mtaa wako.",
    },
  ];

  const statusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "text-green-400";
      case "Rejected":
        return "text-red-400";
      case "Pending":
        return "text-yellow-400";
      case "Escalated":
        return "text-orange-400";
      default:
        return "text-gray-300";
    }
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "Approved":
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case "Rejected":
        return <XCircle className="w-5 h-5 text-red-400" />;
      case "Pending":
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case "Escalated":
        return <AlertTriangle className="w-5 h-5 text-orange-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-300" />;
    }
  };

  const handleServiceClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-yellow-400 mb-2">
          Huduma za E-Serikali ya Mtaa
        </h1>
        <p className="text-gray-200 text-sm max-w-2xl mx-auto">
          Chagua huduma unayohitaji kutoka kwenye orodha hapa chini au fuatilia
          hali ya maombi yako yaliyowasilishwa.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer transition transform hover:scale-[1.02] shadow-lg"
          >
            {s.icon}
            <h3 className="mt-3 font-semibold text-lg text-yellow-300">
              {s.name}
            </h3>
            <p className="text-sm text-gray-200 mt-2">{s.desc}</p>
            <button
              onClick={() => handleServiceClick(s.path)}
              className="mt-4 px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow transition"
            >
              Fungua Huduma
            </button>
          </div>
        ))}
      </div>

      {/* APPLICATION STATUS */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-yellow-400">
            Hali ya Maombi Yangu
          </h2>
          <div className="flex items-center gap-2 mt-3 sm:mt-0">
            <Search className="w-4 h-4 text-yellow-300" />
            <input
              type="text"
              placeholder="Tafuta huduma..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/20 border border-white/30 rounded-lg px-3 py-1.5 text-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-white/20 text-yellow-400 uppercase text-xs">
                <th className="py-2 px-3">#</th>
                <th className="py-2 px-3">Huduma</th>
                <th className="py-2 px-3">Tarehe</th>
                <th className="py-2 px-3">Hali</th>
                <th className="py-2 px-3">Maelezo</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.length > 0 ? (
                filteredApps.map((app, i) => (
                  <tr
                    key={app.id}
                    className="border-b border-white/10 hover:bg-white/10 transition"
                  >
                    <td className="py-2 px-3 text-gray-200">{i + 1}</td>
                    <td className="py-2 px-3 font-semibold text-white">
                      {app.type}
                    </td>
                    <td className="py-2 px-3 text-gray-300">{app.date}</td>
                    <td
                      className={`py-2 px-3 font-medium flex items-center gap-1 ${statusColor(
                        app.status
                      )}`}
                    >
                      {statusIcon(app.status)} {app.status}
                    </td>
                    <td className="py-2 px-3 text-gray-300">
                      {app.remarks || "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="py-4 text-center text-gray-400 italic"
                  >
                    Hakuna maombi yaliyopatikana.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
