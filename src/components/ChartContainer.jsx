import React from "react";

const ChartContainer = ({
  title,
  icon: Icon,
  iconColor = "text-blue-500",
  children,
}) => {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg p-5 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
      
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        {Icon && (
          <div className="bg-white p-2 rounded-lg shadow-sm">
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        )}
        <h3 className="text-lg font-semibold text-slate-700">
          {title}
        </h3>
      </div>

      {/* Chart Area */}
      <div className="w-full overflow-x-auto scrollbar-hide">
        {children}
      </div>
    </div>
  );
};

export default ChartContainer;