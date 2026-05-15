import React from "react";
import { Users, CheckCircle, Clock } from "lucide-react";

export default function StatsCards({
  totalMembers = 0,
}: {
  totalMembers?: number;
}) {
  return (
    <div className="w-full px-8 py-10 bg-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group relative bg-white/80 backdrop-blur-xl border border-blue-100 rounded-3xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-100/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <div className="relative z-10 flex justify-between items-center">
            <div style={{ padding: "12px" }} className="space-y-3">
              <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
                Total Members
              </p>

              <h2 className="text-4xl font-bold text-slate-800">
                {totalMembers}
              </h2>

              <span className="inline-block text-xs font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                100% of team
              </span>
            </div>

            <div
              style={{ marginRight: "12px" }}
              className=" bg-blue-50 rounded-2xl text-blue-600 shadow-inner group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
            >
              <Users className="w-7 h-7" />
            </div>
          </div>
        </div>

        <div className="group relative bg-white/80 backdrop-blur-xl border border-emerald-100 rounded-3xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-100/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <div className="relative z-10 flex justify-between items-center">
            <div style={{ padding: "12px" }} className="space-y-3">
              <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
                Active Users
              </p>

              <h2 className="text-4xl font-bold text-slate-800">18</h2>

              <span className="inline-block text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                75% of team
              </span>
            </div>

            <div
              style={{ marginRight: "12px" }}
              className="p-4 bg-emerald-50 rounded-2xl text-emerald-600 shadow-inner group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300"
            >
              <CheckCircle className="w-7 h-7" />
            </div>
          </div>
        </div>

        <div className="group relative bg-white/80 backdrop-blur-xl border border-rose-100 rounded-3xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-100/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <div className="relative z-10 flex justify-between items-center">
            <div style={{ padding: "12px" }} className="space-y-3">
              <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
                Absent Users
              </p>

              <h2 className="text-4xl font-bold text-slate-800">6</h2>

              <span className="inline-block text-xs font-medium text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
                25% of team
              </span>
            </div>

            <div
              style={{ marginRight: "12px" }}
              className="p-4 bg-rose-50 rounded-2xl text-rose-600 shadow-inner group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all duration-300"
            >
              <Clock className="w-7 h-7" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
