import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Users,
  Building,
  Briefcase,
  Building2,
  Scale,
  CheckCircle,
  FileUp,
  FileText,
  BarChart3,
} from "lucide-react";

/* =====================
   Types
===================== */

type StatusKey =
  | "Individual"
  | "HUF"
  | "Firm"
  | "LLP"
  | "Company"
  | "Trust"
  | "GST"
  | "MutualFunds";

type StatusCard = {
  key: StatusKey;
  title: string;
  icon: React.ReactNode;
};

/* =====================
   Component
===================== */

const StatusPage: React.FC = () => {
  const navigate = useNavigate();

  const [selectedStatus, setSelectedStatus] = useState<StatusKey | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const statusCards: StatusCard[] = [
    { key: "Individual", title: "Individual", icon: <User size={26} /> },
    { key: "HUF", title: "Hindu Undivided Family (HUF)", icon: <Users size={26} /> },
    { key: "Firm", title: "Firm (excluding LLP)", icon: <Building size={26} /> },
    { key: "LLP", title: "LLP", icon: <Briefcase size={26} /> },
    { key: "Company", title: "Company", icon: <Building2 size={26} /> },
    {
      key: "Trust",
      title: "Trust / Political Party / Institution / AOP / BOI / Local Authority",
      icon: <Scale size={26} />,
    },
    {
      key: "GST",
      title: "GST Services",
      icon: <FileText size={26} />,
    },
    {
      key: "MutualFunds",
      title: "Mutual Funds Resources",
      icon: <BarChart3 size={26} />,
    },
  ];

  const handleContinue = () => {
    if (!file || !selectedStatus) return;

    switch (selectedStatus) {
      case "Company":
        navigate("/who-should-file-itr/company-itr");
        break;
      case "Trust":
        navigate("/who-should-file-itr/trust-itr");
        break;
      case "Individual":
        navigate("/who-should-file-itr/details");
        break;
      case "HUF":
        navigate("/who-should-file-itr/huf-itr");
        break;
      case "LLP":
        navigate("/who-should-file-itr/llp-itr");
        break;
      case "Firm":
        navigate("/who-should-file-itr/firm-itr");
        break;
      default:
        navigate("/who-should-file-itr/details");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-10">
      <div className="w-full max-w-7xl">
        <Link
          to="/who-should-file-itr"
          className="inline-block mb-6 text-[#00a878] font-semibold text-sm hover:underline"
        >
          ← Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 mb-10">
          <div className="lg:col-span-5 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              Status Information:
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8 justify-self-center">
            {statusCards.map((item) => {
              const active = selectedStatus === item.key;

              return (
                <div
                  key={item.key}
                  onClick={() => {
                    setSelectedStatus(item.key);
                    setFile(null);
                  }}
                  className={`h-40 w-[220px] rounded-2xl border
                    flex flex-col items-center justify-center text-center
                    cursor-pointer transition-all
                    ${
                      active
                        ? "border-[#00a878] shadow-[0_0_0_2px_rgba(0,168,120,0.25)]"
                        : "border-slate-200 hover:shadow-md"
                    }`}
                >
                  <div
                    className={`w-16 h-16 rounded-full mb-4 flex items-center justify-center
                    ${
                      active
                        ? "bg-[#00a878] text-white"
                        : "bg-[#eafff5] text-[#00a878]"
                    }`}
                  >
                    {item.icon}
                  </div>

                  <p
                    className={`text-sm font-semibold px-4 ${
                      active ? "text-[#00a878]" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              className="h-[520px] w-full max-w-[560px]
              bg-[#f2fdf9] border border-[#00a878]
              rounded-3xl px-14 py-12
              flex flex-col justify-between"
            >
              {!selectedStatus ? (
                <div className="flex items-center justify-center h-full text-center">
                  <p className="text-slate-500 text-sm">
                    Please select a status from the options on the left.
                  </p>
                </div>
              ) : (
                <>
                  <div className="relative text-center">
                    <div className="flex justify-center mb-6">
                      <CheckCircle size={48} className="text-[#00a878]" />
                    </div>

                    <h3 className="text-lg font-semibold text-[#00a878]">
                      You have selected "{selectedStatus}"
                    </h3>

                    <p className="text-slate-700 text-sm max-w-md mx-auto">
                      This status has been confirmed for your tax filing process.
                    </p>
                  </div>

                  <div className="text-sm text-slate-800 space-y-3 mt-6 text-center">
                    <p className="font-semibold">Status Details:</p>
                    <ul className="list-disc list-inside inline-block text-left">
                      <li>Selected Category: {selectedStatus}</li>
                      <li>Status: Confirmed</li>
                      <li>Ready to Proceed: Yes</li>
                    </ul>
                  </div>

                  <div className="flex justify-center">
                    <label
                      className="mt-10 w-full max-w-md cursor-pointer
                      rounded-2xl border-2 border-dashed border-[#00a878]
                      bg-white px-6 py-6 flex flex-col items-center
                      hover:bg-[#e6fbf3] transition-all"
                    >
                      <div className="mb-4 h-12 w-12 rounded-full bg-[#e6fbf3] flex items-center justify-center">
                        <FileUp size={22} className="text-[#00a878]" />
                      </div>

                      <p className="text-[#00a878] font-semibold text-lg">
                        Upload Required Document
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        PDF, JPG or PNG • Max size 5MB
                      </p>

                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          setFile(e.target.files?.[0] ?? null)
                        }
                      />
                    </label>
                  </div>

                  {file && (
                    <p className="text-xs text-green-600 text-center mt-2">
                      Uploaded: {file.name}
                    </p>
                  )}

                  <div className="flex justify-center mt-4">
                    <button
                      disabled={!file}
                      onClick={handleContinue}
                      className={`px-14 py-3 rounded-xl font-bold transition-all ${
                        file
                          ? "bg-[#00a878] hover:bg-[#00966a] text-white"
                          : "bg-slate-300 text-slate-500 cursor-not-allowed"
                      }`}
                    >
                      Continue
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusPage;
