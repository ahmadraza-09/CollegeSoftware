import React from "react";
import { clsx } from "clsx";

export const Card = ({
  children,
  className,
  padding = "md",
  hover = false,
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={clsx(
        "bg-white rounded-lg shadow-sm border border-gray-200",
        paddingClasses[padding],
        hover && "hover:shadow-md transition-shadow duration-200",
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }) => (
  <div className={clsx("border-b border-gray-200 pb-4 mb-4", className)}>
    {children}
  </div>
);

export const CardTitle = ({ children, className }) => (
  <h3 className={clsx("text-lg font-semibold text-gray-900", className)}>
    {children}
  </h3>
);
