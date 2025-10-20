import DashboardLayout from "@/components/DashboardLayout";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Dashboard = () => {
  const stats = [
    { label: "Yesterday Requests", value: "100" },
    { label: "Yesterday Requests", value: "100" },
    { label: "Yesterday Requests", value: "100" },
    { label: "Yesterday Requests", value: "100" },
  ];

  const areaData = [
    { name: "June", value: 30 },
    { name: "July", value: 50 },
    { name: "August", value: 40 },
    { name: "September", value: 60 },
    { name: "October", value: 55 },
    { name: "November", value: 45 },
  ];

  const lineData = [
    { name: "June", blue: 25, green: 30 },
    { name: "July", blue: 30, green: 25 },
    { name: "August", blue: 28, green: 32 },
    { name: "September", blue: 35, green: 38 },
    { name: "October", blue: 32, green: 35 },
    { name: "November", value: 38, green: 30 },
  ];

  const pieData = [
    { name: "Dummy 1", value: 20 },
    { name: "Dummy 2", value: 35 },
    { name: "Dummy 3", value: 20 },
    { name: "Dummy 4", value: 15 },
    { name: "Dummy 5", value: 10 },
  ];

  const statusData = [
    { label: "Answered", count: "09", color: "bg-success" },
    { label: "Application Error", count: "09", color: "bg-success" },
    { label: "Busy switch off", count: "13", color: "bg-success" },
    { label: "Call-Flow-Error", count: "01", color: "bg-success" },
    { label: "Unanswered", count: "02", color: "bg-success" },
  ];

  const rateMetrics = [
    { label: "Chat Rate", value: "4.12" },
    { label: "Voice Rate", value: "4.12" },
    { label: "Call Rate", value: "4.12" },
  ];

  const COLORS = [
    "hsl(var(--chart-3))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
    "hsl(var(--primary))",
  ];

  const generateWaveformData = () => {
    const points = 50; // More points for a smoother waveform
    return Array.from({ length: points }, (_, i) => ({
      value: Math.random() * 40 + 30 + Math.sin(i * 0.5) * 20, // Creates wave-like patterns
    }));
  };

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/50 to-transparent"></div>
              <div className="text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Area Chart */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Dummy Status
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fillOpacity={1}
                  fill="url(#colorGreen)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Dummy Status
            </h3>
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                {pieData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index] }}
                    ></div>
                    <span className="text-foreground">{item.name}</span>
                    <span className="text-muted-foreground">{item.value}%</span>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width="62%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ value }) => `${value}%`}
                    labelLine={true}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              
            </div>
          </div>

          {/* Status & Call Count */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-foreground">Status</h3>
              <h3 className="text-lg font-semibold text-foreground">
                Call Count
              </h3>
            </div>
            <div className="space-y-2">
              {statusData.map((item, index) => (
                <div
                  key={index}
                  className={`${item.color} rounded-lg p-3 flex justify-between items-center`}
                >
                  <span className="text-sm font-medium text-black">
                    {item.label}
                  </span>
                  <span className="text-sm font-bold text-black">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Line Chart */}
          <div className="lg:col-span-1 bg-card border border-border rounded-lg p-6 h-[400px]">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Dummy Status
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Line
                  type="monotone"
                  dataKey="blue"
                  stroke="hsl(var(--info))"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="green"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Candlestick-style Chart */}
          <div className="lg:col-span-1 bg-card border border-border rounded-lg p-6 h-[400px]">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Dummy Status
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Line
                  type="monotone"
                  dataKey="green"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Status & Metrics */}
          <div className="lg:col-span-1 space-y-6">
            {/* Rate Metrics */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="space-y-6 h-[368px]">
                {rateMetrics.map((metric, index) => (
                  <div
                    key={index}
                    className={
                      index !== rateMetrics.length - 1
                        ? "pb-6 border-b border-border"
                        : ""
                    }
                  >
                    <div className="flex items-center gap-4">
                      {/* Left side - Text content */}
                      <div className="flex flex-col">
                        <div className="text-3xl font-bold text-foreground">
                          {metric.value}
                        </div>
                        <div className="text-sm text-muted-foreground whitespace-nowrap">
                          {metric.label}
                        </div>
                      </div>

                      {/* Right side - Waveform */}
                      <div className="flex-1 h-12">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={generateWaveformData()}>
                            <defs>
                              <linearGradient
                                id={`gradient-${index}`}
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop
                                  offset="0%"
                                  stopColor="hsl(var(--info))"
                                  stopOpacity={0.8}
                                />
                                <stop
                                  offset="100%"
                                  stopColor="hsl(var(--info))"
                                  stopOpacity={0.2}
                                />
                              </linearGradient>
                            </defs>
                            <Area
                              type="natural"
                              dataKey="value"
                              stroke="hsl(var(--info))"
                              strokeWidth={2}
                              fill={`url(#gradient-${index})`}
                              fillOpacity={1}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
