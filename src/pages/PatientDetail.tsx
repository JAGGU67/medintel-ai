import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, MapPin, Calendar, Pill } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { patients, patientVisits } from "@/data/mockData";

const riskColors = {
  low: "bg-accent/10 text-accent border-accent/30",
  medium: "bg-warning/10 text-warning border-warning/30",
  high: "bg-destructive/10 text-destructive border-destructive/30",
};

const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = patients.find((p) => p.id === id);
  const visits = patientVisits[id || ""] || [];

  if (!patient) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Patient not found</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <Button variant="ghost" size="sm" onClick={() => navigate("/patients")} className="gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Patients
        </Button>

        {/* Patient Header */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="h-16 w-16 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold text-xl shrink-0">
              {patient.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-xl font-display font-bold text-foreground">{patient.name}</h1>
                <Badge variant="outline" className={`text-[10px] capitalize ${riskColors[patient.riskLevel]}`}>
                  {patient.riskLevel} risk
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{patient.id} · {patient.age} years · {patient.gender}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {patient.phone}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {patient.village}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Last visit: {patient.lastVisit}</span>
              </div>
            </div>
            <Button size="sm" className="gradient-primary text-primary-foreground" onClick={() => navigate("/consultation")}>
              New Consultation
            </Button>
          </div>
        </div>

        {/* Visit Timeline */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="font-display font-semibold text-foreground mb-6">Visit History</h2>

          {visits.length === 0 ? (
            <p className="text-sm text-muted-foreground">No visit records available for this patient.</p>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

              <div className="space-y-8">
                {visits.map((visit, i) => (
                  <div key={visit.id} className="relative flex gap-4">
                    <div className={`relative z-10 h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${i === 0 ? "gradient-primary" : "bg-muted border border-border"}`}>
                      <Calendar className={`h-4 w-4 ${i === 0 ? "text-primary-foreground" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-foreground">{visit.date}</span>
                        {i === 0 && <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20">Latest</Badge>}
                      </div>
                      <p className="text-sm text-foreground mt-1">{visit.diagnosis}</p>

                      {/* Symptoms */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {visit.symptoms.map((s, j) => (
                          <Badge key={j} variant="secondary" className="text-[10px] py-0.5">{s}</Badge>
                        ))}
                      </div>

                      {/* Prescription */}
                      <div className="mt-3 bg-muted/30 rounded-lg p-3 space-y-1.5">
                        {visit.prescription.map((p, j) => (
                          <div key={j} className="flex items-center gap-2 text-xs text-foreground">
                            <Pill className="h-3 w-3 text-primary shrink-0" />
                            <span className="font-medium">{p.medicine}</span>
                            <span className="text-muted-foreground">– {p.frequency}, {p.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDetail;
