import { useEffect, useState } from "react";
import API from "../services/api";
import ModelPerformance from "../components/ModelPerformance";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";

const COLORS = ["#ef4444", "#22c55e"];

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [probabilityData, setProbabilityData] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await API.get("/dashboard/stats");
                setStats(response.data);
                const probabilityResponse = await API.get(
                    "/dashboard/probabilities"
                );

                setProbabilityData(probabilityResponse.data);
            } catch (err) {
                setError("Unable to fetch dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <p>Loading dashboard...</p>;
    if (error) return <p>{error}</p>;

    const chartData = [
        { name: "Churn", value: stats.churn_customers },
        { name: "No Churn", value: stats.no_churn_customers },
    ];

    const barData = [
        { name: "Churn", customers: stats.churn_customers },
        { name: "No Churn", customers: stats.no_churn_customers },
    ];

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p>Customer churn prediction overview.</p>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Total Predictions</h3>
                    <h2>{stats.total_predictions}</h2>
                </div>

                <div className="stat-card">
                    <h3>Churn Customers</h3>
                    <h2>{stats.churn_customers}</h2>
                </div>

                <div className="stat-card">
                    <h3>No Churn Customers</h3>
                    <h2>{stats.no_churn_customers}</h2>
                </div>

                <div className="stat-card">
                    <h3>Churn Rate</h3>
                    <h2>{stats.churn_rate}%</h2>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Churn Distribution</h3>

                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={entry.name} fill={COLORS[index]} />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Prediction Comparison</h3>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={barData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="customers" fill="#2563eb" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="chart-card probability-chart">
                    <h3>Churn Probability Distribution</h3>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={probabilityData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="range" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="customers" fill="#8b5cf6" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                
            </div>
            <ModelPerformance />
        </div>
    );
}

export default Dashboard;