import { useState } from "react";
import { Search, Filter, ChevronRight } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { patients } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

const riskColors = {
  low: "bg-accent/10 text-accent border-accent/30",
  medium: "bg-warning/10 text-warning border-warning/30",
  high: "bg-destructive/10 text-destructive border-destructive/30",
};

const Patients = () => {
  const [search, setSearch] = useState("");
  const [filterRisk, setFilterRisk] = useState<string>("all");
  const navigate = useNavigate();

  const filtered = patients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase()) ||
      p.village.toLowerCase().includes(search.toLowerCase()) ||
      search.toLowerCase().includes("last visit");
    const matchesRisk = filterRisk === "all" || p.riskLevel === filterRisk;
    return matchesSearch && matchesRisk;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Patients</h1>
          <p className="text-sm text-muted-foreground mt-1">{patients.length} registered patients</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Smart search... e.g. 'Ramesh last visit'"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10"
            />
          </div>
          <div className="flex gap-2">
            {["all", "high", "medium", "low"].map((r) => (
              <Button
                key={r}
                variant={filterRisk === r ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterRisk(r)}
                className="capitalize text-xs"
              >
                {r === "all" ? "All" : r + " Risk"}
              </Button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">Patient</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs uppercase tracking-wide hidden md:table-cell">Location</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs uppercase tracking-wide hidden sm:table-cell">Condition</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs uppercase tracking-wide">Risk</th>
                  <th className="text-left p-3 font-medium text-muted-foreground text-xs uppercase tracking-wide hidden lg:table-cell">Last Visit</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((patient) => (
                  <tr
                    key={patient.id}
                    className="border-b border-border/50 hover:bg-muted/20 cursor-pointer transition-colors"
                    onClick={() => navigate(`/patients/${patient.id}`)}
                  >
                    <td className="p-3">
                      <div>
                        <p className="font-medium text-foreground">{patient.name}</p>
                        <p className="text-xs text-muted-foreground">{patient.id} · {patient.age}y · {patient.gender}</p>
                      </div>
                    </td>
                    <td className="p-3 hidden md:table-cell text-muted-foreground">{patient.village}</td>
                    <td className="p-3 hidden sm:table-cell text-foreground">{patient.condition}</td>
                    <td className="p-3">
                      <Badge variant="outline" className={`text-[10px] capitalize ${riskColors[patient.riskLevel]}`}>
                        {patient.riskLevel}
                      </Badge>
                    </td>
                    <td className="p-3 hidden lg:table-cell text-muted-foreground">{patient.lastVisit}</td>
                    <td className="p-3">
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="p-8 text-center text-sm text-muted-foreground">No patients found.</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Patients;
