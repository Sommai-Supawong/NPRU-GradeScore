import React from "react";
import Button from "../ui/button";
import logo from "../../assets/Npru-logo.png";

const Navbar = () => {
  const navLinks = [
    { label: "คะแนนและเกรด", href: "#home" },
    { label: "ประวัตินักศึกษา", href: "#courses" },
  ];

  return (
    <nav className="relative z-50 mx-4 mt-5 sm:mx-6 lg:mx-10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full border border-slate-200 bg-white px-4 shadow-sm sm:px-6">
        <a href="#home" className="flex min-w-0 items-center gap-2.5">
          <img
            src={logo}
            alt="NPRU Logo"
            className="h-9 w-auto shrink-0 object-contain sm:h-10"
          />
          <span className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            NPRU Student
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-7">
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-slate-950"
              >
                {link.label}
              </a>
            ))}
          </div>

          <Button
            variant="primary"
            className="h-10 whitespace-nowrap rounded-full bg-black px-4 text-sm font-medium text-white hover:bg-gray-800 active:bg-gray-900 sm:px-5"
            onClick={() => alert("เข้าสู่ระบบ")}
          >
            เข้าสู่ระบบ
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
