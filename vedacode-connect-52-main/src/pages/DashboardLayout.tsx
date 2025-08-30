import React, { useState } from "react";
import { LayoutDashboard, User } from "lucide-react";
import SchoolDashboard from "@/components/school/SchoolDashboard";
import { motion, AnimatePresence } from "framer-motion";

const DashboardLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState("student");

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-6">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <LayoutDashboard className="h-5 w-5" /> Dashboard
        </h1>

        <nav className="space-y-3">
          <button
            onClick={() => setActiveTab("student")}
            className={`flex items-center gap-2 px-3 py-2 rounded-md w-full text-left transition ${
              activeTab === "student"
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-700"
            }`}
          >
            <User className="h-4 w-4" /> Student
          </button>
        </nav>
      </aside>

      {/* Main Content with Animation */}
      <main className="flex-1 bg-gray-50 p-8 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          {activeTab === "student" && (
            <motion.div
              key={activeTab}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-20%", opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 p-8"
            >
              <SchoolDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default DashboardLayout;
