import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TemperatureChart = ({ data }) => {
    const chartData = data.map((temp, index) => ({
        time: `T${index + 1}`,
        temperature: temp
    }));

    return (
        <div className="bg-white p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4">Temperature (°C)</h4>
            <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="temperature" stroke="#f59e0b" fill="#fbbf24" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TemperatureChart;
