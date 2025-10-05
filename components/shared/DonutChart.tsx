import React from 'react';

const DonutChart: React.FC<{ data: { label: string; value: number; color: string }[], total: number }> = ({ data, total }) => {
    if (total === 0) return <div className="flex items-center justify-center h-48 text-gray-500">No data</div>;

    let cumulativePercent = 0;
    const radius = 55;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className="relative w-48 h-48 mx-auto">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
                <circle className="stroke-gray-200" strokeWidth="20" fill="transparent" r={radius} cx="70" cy="70" />
                {data.map((item) => {
                    if (item.value === 0) return null;
                    const percent = (item.value / total) * 100;
                    const offset = (cumulativePercent / 100) * circumference;
                    const dashArray = `${(percent / 100) * circumference} ${circumference}`;
                    cumulativePercent += percent;
                    return (
                        <circle
                            key={item.label}
                            className={item.color}
                            strokeWidth="20"
                            strokeDasharray={dashArray}
                            strokeDashoffset={-offset}
                            fill="transparent"
                            r={radius}
                            cx="70"
                            cy="70"
                        />
                    );
                })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-800">{total}</span>
                <span className="text-sm text-gray-500">Loans</span>
            </div>
        </div>
    );
};

export default DonutChart;
