import { NavLink, useNavigate } from "react-router-dom";
import {
  MdDashboard,
  MdMenuBook,
  MdPeople,
  MdSettings,
  MdAdd,
  MdSchool,
  MdClose,
} from "react-icons/md";

import { ClipboardCheck } from "lucide-react";
import { useBranding } from "../../shared/hooks/useBranding";
import { useEffect, useState } from "react";
import api from "../../shared/api";

export default function AdminSidebar({ open, onClose }) {
  const brand = useBranding();
  const navigate = useNavigate();

  const [revenue, setRevenue] = useState(null);

  const menu = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <MdDashboard size={20} />,
    },
    {
      name: "Courses",
      path: "/admin/courses",
      icon: <MdMenuBook size={20} />,
    },
    // {
    //   name: "Certifications",
    //   path: "/admin/tests",
    //   icon: <ClipboardCheck size={20} />,
    // },
    {
      name: "Students",
      path: "/admin/students",
      icon: <MdPeople size={20} />,
    },
    {
      name: "Teachers",
      path: "/admin/teachers",
      icon: <MdSchool size={20} />,
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: <MdSettings size={20} />,
    },
  ];

  // Load Revenue
  useEffect(() => {
    async function loadRevenue() {
      try {
        const { data } = await api.get(
          "/adminDashboard/dashboard"
        );

        setRevenue(data.revenue.total);
      } catch (err) {
        console.error("Revenue fetch error:", err);
      }
    }

    loadRevenue();
  }, []);

  return (
    <>
      {/* MOBILE BACKDROP */}
      {open && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-screen w-[280px]
          bg-white border-r border-slate-200
          z-50 flex flex-col
          transform transition-all duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        {/* HEADER */}
        <div className="h-20 px-6 border-b border-slate-100 flex items-center justify-between">

          <div className="flex items-center gap-3">

            {/* LOGO */}
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.siteName}
                className="h-11 w-auto object-contain"
              />
            ) : (
              <div
                className="h-11 w-11 rounded-2xl flex items-center justify-center text-white font-bold text-lg"
                style={{
                  background: brand.colors.primary,
                }}
              >
                {brand.siteName?.charAt(0)}
              </div>
            )}

            {/* BRAND */}
            <div>
              <h2 className="text-sm font-bold text-slate-800 tracking-tight">
                {brand.siteName || "Ascendia AI"}
              </h2>

              <p className="text-xs text-slate-400 uppercase tracking-wider">
                Admin Panel
              </p>
            </div>
          </div>

          {/* MOBILE CLOSE */}
          <button
            onClick={onClose}
            className="md:hidden h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center"
          >
            <MdClose size={20} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 overflow-y-auto px-4 py-6  no-scrollbar">

          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 px-3 mb-4">
            Navigation
          </p>

          <nav className="space-y-0  no-scrollbar">

            {menu.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/admin"}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  group flex items-center gap-3
                  px-4 py-1 rounded-2xl
                  transition-all duration-200
                  text-sm font-medium
                  ${
                    isActive
                      ? "shadow-sm"
                      : "hover:bg-slate-100"
                  }
                `
                }
                style={({ isActive }) => ({
                  background: isActive
                    ? `${brand.colors.primary}15`
                    : "transparent",

                  color: isActive
                    ? brand.colors.primary
                    : "#334155",
                })}
              >

                {/* ICON */}
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background:
                      item.path === window.location.pathname
                        ? `${brand.colors.primary}20`
                        : "#f8fafc",
                  }}
                >
                  {item.icon}
                </div>

                {/* LABEL */}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* BOTTOM PANEL */}
        <div className="p-4 border-t border-slate-100">

          {/* STATS CARD */}
          <div className="rounded-3xl p-5 bg-slate-50 border border-slate-100">

            <div className="flex items-center justify-between mb-4">

              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Total Revenue
                </p>

                <h3 className="text-2xl font-black text-slate-800 mt-1">
                  {revenue !== null
                    ? `₹${revenue}`
                    : "—"}
                </h3>
              </div>

              <div
                className="h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-sm"
                style={{
                  background: brand.colors.primary,
                }}
              >
                <ClipboardCheck size={22} />
              </div>
            </div>

            {/* BUTTON */}
            <button
              onClick={() =>
                navigate("/admin/courses/new")
              }
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                background: brand.colors.primary,
              }}
            >
              <MdAdd size={20} />
              Create New Course
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}