import { useState, useRef, useEffect } from "react";
import {
  MdPerson,
  MdLogout,
  MdMenu,
  MdKeyboardArrowDown,
} from "react-icons/md";

import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../../shared/auth";
import { useBranding } from "../../shared/hooks/useBranding";

export default function AdminHeader({ onMenuClick }) {
  const brand = useBranding();
  const navigate = useNavigate();
  const user = getUser();

  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 sticky top-0 z-40">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {/* MOBILE MENU */}
        <button
          onClick={onMenuClick}
          className="md:hidden h-10 w-10 rounded-xl flex items-center justify-center border border-slate-200 hover:bg-slate-100 transition"
        >
          <MdMenu size={22} />
        </button>

        {/* TITLE */}
        <div className="flex flex-col leading-tight">
          <h1 className="text-sm md:text-lg font-bold text-slate-800 tracking-tight">
            {brand.siteName || "Ascendia AI"}
          </h1>

          <p className="hidden md:block text-xs text-slate-400 font-medium">
            Administration Panel
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative" ref={dropdownRef}>

        {/* PROFILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 pl-2 pr-3 py-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-all shadow-sm"
        >

          {/* AVATAR */}
          <div
            className="h-10 w-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm"
            style={{
              background: brand.colors.primary,
            }}
          >
            {(user?.name || "A")
              .charAt(0)
              .toUpperCase()}
          </div>

          {/* USER INFO */}
          <div className="hidden sm:flex flex-col items-start leading-tight">

            <span className="text-sm font-semibold text-slate-800">
              {user?.name || "Administrator"}
            </span>

            <span className="text-xs text-slate-400 uppercase tracking-wide">
              Admin Access
            </span>
          </div>

          <MdKeyboardArrowDown
            size={20}
            className={`text-slate-500 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-100">

            {/* USER SECTION */}
            <div className="px-4 py-4 border-b border-slate-100 bg-slate-50">

              <p className="font-semibold text-slate-800 text-sm">
                {user?.name || "Administrator"}
              </p>

              <p className="text-xs text-slate-500 mt-1">
                {user?.email || "Admin Access"}
              </p>
            </div>

            {/* MENU ITEMS */}
            <div className="p-2">

              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/admin/settings");
                }}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
              >
                <MdPerson size={18} />
                Profile Settings
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
              >
                <MdLogout size={18} />
                Logout
              </button>

            </div>
          </div>
        )}
      </div>
    </header>
  );
}