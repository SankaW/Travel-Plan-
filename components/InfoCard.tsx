import React from 'react';

interface InfoCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  colorClass?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, icon, children, colorClass = "bg-white" }) => {
  return (
    <div className={`${colorClass} rounded-xl p-6 shadow-md border border-gray-100`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-mexico-green/10 rounded-full text-mexico-green">
          {icon}
        </div>
        <h3 className="font-serif text-lg font-bold text-mexico-slate">{title}</h3>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};