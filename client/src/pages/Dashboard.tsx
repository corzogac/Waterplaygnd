import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, LineChart, PieChart, Activity, Droplets, DollarSign, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className="container py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-primary mb-2">Utility Dashboard</h1>
          <p className="text-muted-foreground text-lg">Real-time monitoring of key performance indicators.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium bg-muted px-4 py-2 border border-border">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          System Status: Optimal
        </div>
      </div>

      {/* KPI Cards - Swiss Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { title: "Non-Revenue Water", value: "24%", change: "-2.1%", icon: Droplets, color: "text-blue-500" },
          { title: "Operating Ratio", value: "0.85", change: "+0.03", icon: Activity, color: "text-green-500" },
          { title: "Collection Efficiency", value: "92%", change: "+1.5%", icon: DollarSign, color: "text-purple-500" },
          { title: "Critical Alerts", value: "3", change: "Active", icon: AlertTriangle, color: "text-destructive" },
        ].map((kpi, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border shadow-sm hover:shadow-md transition-shadow rounded-none h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-display font-bold text-primary">{kpi.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className={kpi.change.includes("-") ? "text-green-600" : kpi.change.includes("+") ? "text-green-600" : "text-destructive"}>
                    {kpi.change}
                  </span>{" "}
                  from last month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Section */}
      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-muted p-1 rounded-none border border-border w-full md:w-auto flex justify-start">
          <TabsTrigger value="overview" className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm">Overview</TabsTrigger>
          <TabsTrigger value="financial" className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm">Financial</TabsTrigger>
          <TabsTrigger value="operational" className="rounded-none data-[state=active]:bg-white data-[state=active]:shadow-sm">Operational</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
            {/* Large Chart Area */}
            <Card className="lg:col-span-4 rounded-none border-border shadow-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl text-primary">Water Production vs. Demand</CardTitle>
                <CardDescription>6-month trend analysis</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="h-[300px] w-full bg-muted/20 flex items-center justify-center border border-dashed border-border relative overflow-hidden group">
                  {/* Placeholder for Chart */}
                  <div className="absolute inset-0 flex items-end justify-between px-8 pb-8 pt-16 gap-4 opacity-80">
                    {[65, 72, 68, 75, 82, 78, 85, 90, 88, 92, 95, 89].map((h, i) => (
                      <div key={i} className="w-full bg-secondary/20 hover:bg-secondary/40 transition-colors relative group-hover:scale-y-105 duration-500 origin-bottom" style={{ height: `${h}%` }}>
                        <div className="absolute bottom-0 left-0 w-full bg-primary/80 h-[60%]" />
                      </div>
                    ))}
                  </div>
                  <div className="z-10 bg-background/80 backdrop-blur px-4 py-2 border border-border text-sm font-medium">
                    Interactive Chart Visualization
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Secondary Metrics */}
            <Card className="lg:col-span-3 rounded-none border-border shadow-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl text-primary">Customer Categories</CardTitle>
                <CardDescription>Distribution by volume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full flex items-center justify-center relative">
                  {/* Abstract Pie Chart Representation */}
                  <div className="relative w-48 h-48 rounded-full border-[16px] border-muted flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[16px] border-primary border-t-transparent border-l-transparent rotate-45" />
                    <div className="absolute inset-0 rounded-full border-[16px] border-secondary border-b-transparent border-r-transparent border-l-transparent -rotate-12" />
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">12.5k</div>
                      <div className="text-xs text-muted-foreground uppercase">Connections</div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-0 w-full flex justify-between text-xs text-muted-foreground px-4">
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-primary" /> Residential</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-secondary" /> Commercial</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-muted" /> Industrial</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
