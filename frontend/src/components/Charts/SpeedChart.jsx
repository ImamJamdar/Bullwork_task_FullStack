import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SpeedChart = ({ data }) => {
    const chartData = data.map((speed, index) => ({
        time: `T${index + 1}`,
        speed: speed
    }));

    return (
        <div className="bg-white p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4">Speed (km/h)</h4>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SpeedChart;
