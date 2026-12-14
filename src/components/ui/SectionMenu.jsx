import React, { useState } from "react";
import { ChartColumnIncreasing, User } from "lucide-react";

const SectionMenu = ({ className = "" }) => {
  const [activeTab, setActiveTab] = useState("grades");

  const menus = [
    {
      id: "grades",
      label: "คะแนนและเกรด",
      icon: ChartColumnIncreasing,
    },
    {
      id: "profile",
      label: "ประวัตินักศึกษา",
      icon: User,
    },
  ];

  return (
    <div className={`flex justify-center p-4 md:hidden ${className}`}>
      <div className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white p-1 shadow-sm">
        {menus.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            aria-pressed={activeTab === id}
            className={`flex items-center justify-center gap-2
              whitespace-nowrap rounded-lg px-4 py-2.5
              text-sm font-medium transition-all duration-200
              sm:px-8
              ${
                activeTab === id
                  ? "bg-black text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 hover:text-black"
              }`}
          >
            <Icon size={18} strokeWidth={1.8} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SectionMenu;
