import { useState, useEffect } from "react";
import { Check, Printer, FileText } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// 🔥 Replace static AI output with function-based logic
function getInitialPrescription() {
  const stored = localStorage.getItem("latestPrescription");
  if (stored) return JSON.parse(stored);

  // fallback demo data (clean naming)
  return [
    {
      id: 1,
      medicine: "Metformin 500mg",
      dosage: "1 tablet",
      frequency: "Twice daily",
      duration: "30 days",
      instructions: "After meals",
    },
  ];
}

const Prescription = () => {
  const [prescriptionItems, setPrescriptionItems] = useState<any[]>([]);
  const [approved, setApproved] = useState(false);

  // 🔥 Load data dynamically
  useEffect(() => {
    setPrescriptionItems(getInitialPrescription());
  }, []);

  const updateItem = (index: number, field: string, value: string) => {
    setPrescriptionItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const handleApprove = () => {
    setApproved(true);

    // 🔥 Save to localStorage (real data flow)
    localStorage.setItem(
      "latestPrescription",
      JSON.stringify(prescriptionItems),
    );

    toast.success("Prescription approved and saved!");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Prescription</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Review and approve generated prescription
            </p>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Printer className="h-4 w-4" /> Print
          </Button>
        </div>

        {/* Card */}
        <div className="bg-card rounded-xl border overflow-hidden">
          {/* Doctor Info */}
          <div className="p-6 bg-primary text-white flex justify-between">
            <div>
              <h2 className="font-bold text-lg">Dr. Anjali Mehta</h2>
              <p className="text-xs opacity-80">MBBS, MD</p>
              <p className="text-xs opacity-70">Reg No: MH/2019/45672</p>
            </div>
            <div className="text-right">
              <FileText className="inline h-4 w-4" />
              <p className="text-sm">MedIntel Clinic</p>
            </div>
          </div>

          {/* Patient Info */}
          <div className="p-5 border-b bg-muted/30 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-xs text-muted-foreground">Patient</span>
              <p className="font-medium">Ramesh Kumar</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">
                Age / Gender
              </span>
              <p className="font-medium">45 / Male</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Date</span>
              <p className="font-medium">{new Date().toLocaleDateString()}</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Diagnosis</span>
              <p className="font-medium text-xs">Diabetes – Follow-up</p>
            </div>
          </div>

          {/* Medicines */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <span>℞</span>
              <h3 className="font-semibold text-sm">Medications</h3>
              {approved && <Badge className="text-[10px]">Approved</Badge>}
            </div>

            <div className="space-y-4">
              {prescriptionItems.map((item, i) => (
                <div
                  key={i}
                  className="grid md:grid-cols-5 gap-3 p-3 border rounded-lg"
                >
                  <Input
                    value={item.medicine}
                    onChange={(e) => updateItem(i, "medicine", e.target.value)}
                    disabled={approved}
                  />
                  <Input
                    value={item.dosage}
                    onChange={(e) => updateItem(i, "dosage", e.target.value)}
                    disabled={approved}
                  />
                  <Input
                    value={item.frequency}
                    onChange={(e) => updateItem(i, "frequency", e.target.value)}
                    disabled={approved}
                  />
                  <Input
                    value={item.duration}
                    onChange={(e) => updateItem(i, "duration", e.target.value)}
                    disabled={approved}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          {!approved ? (
            <div className="p-5 border-t flex justify-end gap-3">
              <Button variant="outline">Save Draft</Button>
              <Button onClick={handleApprove} className="gap-2">
                <Check className="h-4 w-4" />
                Approve
              </Button>
            </div>
          ) : (
            <div className="p-5 border-t text-center">
              <p className="text-sm text-green-600">
                ✅ Prescription approved successfully
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Prescription;
