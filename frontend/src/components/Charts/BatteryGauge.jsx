const BatteryGauge = ({ percentage }) => {
    const getColor = (value) => {
        if (value > 60) return '#10b981';
        if (value > 30) return '#f59e0b';
        return '#ef4444';
    };

    return (
        <div className="bg-white p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4">Battery Level</h4>
            <div className="flex flex-col items-center justify-center h-[250px]">
                <div className="relative w-48 h-48">
                    <svg className="transform -rotate-90 w-48 h-48">
                        <circle
                            cx="96"
                            cy="96"
                            r="80"
                            stroke="#e5e7eb"
                            strokeWidth="12"
                            fill="none"
                        />
                        <circle
                            cx="96"
                            cy="96"
                            r="80"
                            stroke={getColor(percentage)}
                            strokeWidth="12"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 80}`}
                            strokeDashoffset={`${2 * Math.PI * 80 * (1 - percentage / 100)}`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold" style={{ color: getColor(percentage) }}>
                            {percentage}%
                        </span>
                    </div>
                </div>
                <p className="mt-4 text-gray-600">Current Battery Level</p>
            </div>
        </div>
    );
};

export default BatteryGauge;
