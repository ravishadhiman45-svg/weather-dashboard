import React from "react";

const WeatherCard = ({
  label,
  value,
  subtitle,
  icon: Icon,
  iconColor = "text-blue-600",
}) => {
  return (
    <div className="group relative rounded-xl bg-white/80 p-4 shadow-md backdrop-blur-md transition-transform duration-300 hover:scale-105">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {Icon && (
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full bg-white/50 ${iconColor}`}
            >
              <Icon className="h-4 w-4" />
            </div>
          )}
          <h3 className="text-sm font-semibold text-slate-800">{label}</h3>
        </div>
        <p className="text-xl font-semibold text-slate-800">{value}</p>
      </div>
      {subtitle && <p className="mt-2 text-xs text-slate-600">{subtitle}</p>}
    </div>
  );
};

export default WeatherCard;
