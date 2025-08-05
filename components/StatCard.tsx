
import React from 'react';

interface StatCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
    return (
        <div className="bg-brand-secondary border border-brand-border rounded-lg p-5 flex items-center space-x-4">
            <div className={`p-3 rounded-lg`} style={{ backgroundColor: color + '20', color: color }}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-brand-text-secondary">{title}</p>
                <p className="text-2xl font-bold text-brand-text-primary">{value}</p>
            </div>
        </div>
    );
};

export default StatCard;
