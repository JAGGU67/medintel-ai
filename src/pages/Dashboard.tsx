import { Users, Stethoscope, AlertTriangle, Clock, Activity, TrendingUp, Siren } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { dashboardStats, recentActivity, diseaseData } from "@/data/mockData";
import { motion } from "framer-motion";

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Good Morning, Dr. Anjali 👋</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's your clinical overview for today</p>
        </div>

        {/* Risk Alert Banner */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-destructive/5 border border-destructive/20 p-4 flex items-start gap-3"
        >
          <div className="p-2 rounded-lg bg-destructive/10 shrink-0 mt-0.5">
            <Siren className="h-5 w-5 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm text-destructive">AI Risk Alerts</h3>
            <p className="text-xs text-foreground/70 mt-0.5">
              <strong>Mohan Lal (P005)</strong> – Chest pain + shortness of breath detected. Possible cardiac event. Immediate attention required.
            </p>
            <p className="text-xs text-foreground/70 mt-0.5">
              <strong>Ramesh Kumar (P001)</strong> – HbA1c likely &gt;9%. Uncontrolled diabetes with neuropathy risk.
            </p>
          </div>
          <Badge variant="destructive" className="shrink-0 text-[10px]">3 Active</Badge>
        </motion.div>

        {/* Outbreak Detection Card */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-xl bg-warning/5 border border-warning/20 p-4 flex items-start gap-3"
        >
          <div className="p-2 rounded-lg bg-warning/10 shrink-0 mt-0.5">
            <Activity className="h-5 w-5 text-warning" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm text-warning">Possible Outbreak Detected</h3>
            <p className="text-xs text-foreground/70 mt-0.5">
              Dengue cases increased <strong>42%</strong> in Govindpur and Lakshmipur this week. 12 new cases in last 7 days.
            </p>
          </div>
          <Badge className="shrink-0 text-[10px] bg-warning/10 text-warning border-warning/30">Pattern Alert</Badge>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Patients" value={dashboardStats.totalPatients.toLocaleString()} icon={Users} variant="primary" trend="12% this month" trendUp />
          <StatCard title="Today's Consultations" value={dashboardStats.todayConsultations} icon={Stethoscope} variant="accent" trend="3 remaining" />
          <StatCard title="Pending Follow-ups" value={dashboardStats.pendingFollowUps} icon={Clock} variant="default" trend="5 overdue" />
          <StatCard title="Critical Alerts" value={dashboardStats.criticalAlerts} icon={AlertTriangle} variant="destructive" />
        </div>

        {/* Lower grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Recent Activity */}
          <div className="lg:col-span-3 bg-card rounded-xl border border-border p-5">
            <h2 className="font-display font-semibold text-foreground mb-4 text-sm">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-center gap-3 group">
                  <div className="h-2 w-2 rounded-full shrink-0 bg-primary/50 group-hover:bg-primary transition-colors" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">{item.action} – <span className="font-medium">{item.patient}</span></p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disease Trends */}
          <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
            <h2 className="font-display font-semibold text-foreground mb-4 text-sm">Disease Trends</h2>
            <div className="space-y-3">
              {diseaseData.map((disease) => (
                <div key={disease.name} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{disease.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{disease.cases}</span>
                    {disease.trend === "up" && <TrendingUp className="h-3.5 w-3.5 text-destructive" />}
                    {disease.trend === "down" && <TrendingUp className="h-3.5 w-3.5 text-accent rotate-180" />}
                    {disease.trend === "stable" && <span className="text-xs text-muted-foreground">—</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
