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














// import React, { useEffect, useState } from "react";
// import { Users, CheckCircle, Clock } from "lucide-react";

// export default function StatsCards({
//   totalMembers = 0,
// }: {
//   totalMembers?: number;
// }) {
//   //  ADD: state for dynamic data
//   const [stats, setStats] = useState({
//     totalMembers: 0,
//     activeUsers: 0,
//     inactiveUsers: 0,
//   });

//   //  ADD: loading state (optional but good)
//   const [loading, setLoading] = useState(true);

//   //  ADD: fetch data from your API
//   useEffect(() => {
//     fetch("/api/jira") // 👈 correct API endpoint
//       .then((res) => res.json())
//       .then((data) => {
//         setStats(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       fetch("/api/jira") //  correct endpoint to get updated stats
//         .then((res) => res.json())
//         .then((data) => setStats(data));
//     }, 30000);

//     return () => clearInterval(interval);
//   }, []);

//   const activePercent = stats.totalMembers
//     ? Math.round((stats.activeUsers / stats.totalMembers) * 100)
//     : 0;

//   const inactivePercent = stats.totalMembers
//     ? Math.round((stats.inactiveUsers / stats.totalMembers) * 100)
//     : 0;

//   if (loading) {
//     return <div className="text-center py-10">Loading...</div>;
//   }

//   // Mapping for accurate display
//   const cardData = [
//     {
//       title: "Total Members",
//       value: stats.totalMembers,
//       percentText: "100% of team",
//       color: "blue",
//       icon: <Users className="w-7 h-7" />,
//       bgColor: "bg-blue-50",
//       textColor: "text-blue-600",
//       borderColor: "border-blue-100",
//       percentColor: "text-blue-700 bg-blue-50",
//     },
//     {
//       title: "Active Users",
//       value: stats.activeUsers,
//       percentText: `${activePercent}% of team`,
//       color: "emerald",
//       icon: <CheckCircle className="w-7 h-7" />,
//       bgColor: "bg-emerald-50",
//       textColor: "text-emerald-600",
//       borderColor: "border-emerald-100",
//       percentColor: "text-emerald-700 bg-emerald-50",
//     },
//     {
//       title: "Absent Users",
//       value: stats.inactiveUsers,
//       percentText: `${inactivePercent}% of team`,
//       color: "rose",
//       icon: <Clock className="w-7 h-7" />,
//       bgColor: "bg-rose-50",
//       textColor: "text-rose-600",
//       borderColor: "border-rose-100",
//       percentColor: "text-rose-700 bg-rose-50",
//     },
//   ];

//   return (
//     <div className="w-full px-8 py-10 bg-slate-100">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {cardData.map((card, index) => (
//           <div
//             key={index}
//             className={`group relative bg-white/80 backdrop-blur-xl ${card.borderColor} rounded-3xl p-7 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500`}
//           >
//             <div className="relative z-10 flex justify-between items-center">
//               <div style={{ padding: "12px" }} className="space-y-3">
//                 <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
//                   {card.title}
//                 </p>

//                 <h2 className="text-4xl font-bold text-slate-800">
//                   {card.value}
//                 </h2>

//                 <span
//                   className={`inline-block text-xs font-medium ${card.percentColor} px-3 py-1 rounded-full`}
//                 >
//                   {card.percentText}
//                 </span>
//               </div>

//               <div className={`p-4 ${card.bgColor} rounded-2xl ${card.textColor}`}>
//                 {card.icon}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }