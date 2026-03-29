export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  village: string;
  lastVisit: string;
  condition: string;
  riskLevel: "low" | "medium" | "high";
}

export interface Consultation {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  symptoms: string[];
  diagnosis: string;
  transcript: string;
  prescription: PrescriptionItem[];
}

export interface PrescriptionItem {
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface Visit {
  id: string;
  date: string;
  diagnosis: string;
  symptoms: string[];
  prescription: PrescriptionItem[];
}

export const patients: Patient[] = [
  { id: "P001", name: "Ramesh Kumar", age: 45, gender: "Male", phone: "+91 98765 43210", village: "Govindpur", lastVisit: "2026-03-28", condition: "Type 2 Diabetes", riskLevel: "high" },
  { id: "P002", name: "Sunita Devi", age: 32, gender: "Female", phone: "+91 87654 32109", village: "Lakshmipur", lastVisit: "2026-03-27", condition: "Hypertension", riskLevel: "medium" },
  { id: "P003", name: "Arun Singh", age: 58, gender: "Male", phone: "+91 76543 21098", village: "Rampur", lastVisit: "2026-03-26", condition: "COPD", riskLevel: "high" },
  { id: "P004", name: "Priya Sharma", age: 28, gender: "Female", phone: "+91 65432 10987", village: "Govindpur", lastVisit: "2026-03-25", condition: "Anemia", riskLevel: "low" },
  { id: "P005", name: "Mohan Lal", age: 62, gender: "Male", phone: "+91 54321 09876", village: "Sundarpur", lastVisit: "2026-03-24", condition: "Coronary Heart Disease", riskLevel: "high" },
  { id: "P006", name: "Kavita Yadav", age: 35, gender: "Female", phone: "+91 43210 98765", village: "Lakshmipur", lastVisit: "2026-03-23", condition: "Thyroid Disorder", riskLevel: "low" },
  { id: "P007", name: "Deepak Verma", age: 41, gender: "Male", phone: "+91 32109 87654", village: "Rampur", lastVisit: "2026-03-22", condition: "Asthma", riskLevel: "medium" },
  { id: "P008", name: "Anita Kumari", age: 50, gender: "Female", phone: "+91 21098 76543", village: "Sundarpur", lastVisit: "2026-03-21", condition: "Arthritis", riskLevel: "low" },
];

export const patientVisits: Record<string, Visit[]> = {
  P001: [
    { id: "V001", date: "2026-03-28", diagnosis: "Type 2 Diabetes – Uncontrolled", symptoms: ["Frequent urination", "Excessive thirst", "Blurred vision"], prescription: [{ medicine: "Metformin 500mg", dosage: "1 tablet", frequency: "Twice daily", duration: "30 days", instructions: "After meals" }] },
    { id: "V002", date: "2026-02-15", diagnosis: "Type 2 Diabetes – Follow-up", symptoms: ["Fatigue", "Numbness in feet"], prescription: [{ medicine: "Metformin 500mg", dosage: "1 tablet", frequency: "Twice daily", duration: "30 days", instructions: "After meals" }, { medicine: "Vitamin B12", dosage: "1 tablet", frequency: "Once daily", duration: "30 days", instructions: "After breakfast" }] },
    { id: "V003", date: "2026-01-05", diagnosis: "Diabetes initial diagnosis", symptoms: ["Weight loss", "Frequent urination", "Excessive hunger"], prescription: [{ medicine: "Metformin 250mg", dosage: "1 tablet", frequency: "Once daily", duration: "15 days", instructions: "After dinner" }] },
  ],
  P002: [
    { id: "V004", date: "2026-03-27", diagnosis: "Hypertension – Stage 1", symptoms: ["Headache", "Dizziness"], prescription: [{ medicine: "Amlodipine 5mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days", instructions: "Morning, empty stomach" }] },
  ],
};

export const sampleTranscript = `Doctor: Namaste, Ramesh ji. Kaise hain aap aaj?
Patient: Doctor sahab, mujhe pichle ek hafte se bahut zyada pyas lag rahi hai, aur baar baar bathroom jaana pad raha hai. Aankhen bhi dhundhli ho rahi hain kabhi kabhi.
Doctor: Aapka sugar level check karte hain. Pichli baar aapne dawai li thi?
Patient: Haan doctor, Metformin le raha hoon lekin lagta hai kaam nahi kar rahi.
Doctor: Aapke pairo mein sunn-pan ya jhunjhuni hai?
Patient: Haan, raat ko bahut hoti hai.
Doctor: Theek hai, hum aapki dawai badal dete hain aur kuch tests likhte hain.`;

export const sampleAIOutput = {
  symptoms: ["Excessive thirst (Polydipsia)", "Frequent urination (Polyuria)", "Blurred vision", "Numbness in feet (Peripheral neuropathy)"],
  diagnosis: "Type 2 Diabetes Mellitus – Poorly controlled with possible diabetic neuropathy",
  riskAlerts: ["HbA1c likely elevated – needs immediate lab work", "Peripheral neuropathy – risk of diabetic foot"],
  suggestedTests: ["HbA1c", "Fasting Blood Sugar", "Post-prandial Blood Sugar", "Serum Creatinine", "Nerve Conduction Study"],
  suggestedPrescription: [
    { medicine: "Metformin 1000mg", dosage: "1 tablet", frequency: "Twice daily", duration: "30 days", instructions: "After meals" },
    { medicine: "Glimepiride 1mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days", instructions: "Before breakfast" },
    { medicine: "Methylcobalamin 1500mcg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days", instructions: "After lunch" },
  ],
};

export const dashboardStats = {
  totalPatients: 1247,
  todayConsultations: 18,
  pendingFollowUps: 34,
  criticalAlerts: 3,
};

export const recentActivity = [
  { id: 1, action: "Consultation completed", patient: "Ramesh Kumar", time: "10 mins ago", type: "consultation" as const },
  { id: 2, action: "Prescription generated", patient: "Sunita Devi", time: "25 mins ago", type: "prescription" as const },
  { id: 3, action: "Lab results received", patient: "Arun Singh", time: "1 hour ago", type: "lab" as const },
  { id: 4, action: "Follow-up scheduled", patient: "Priya Sharma", time: "2 hours ago", type: "followup" as const },
  { id: 5, action: "Risk alert triggered", patient: "Mohan Lal", time: "3 hours ago", type: "alert" as const },
];

export const diseaseData = [
  { name: "Diabetes", cases: 312, trend: "up" as const },
  { name: "Hypertension", cases: 287, trend: "up" as const },
  { name: "COPD", cases: 145, trend: "stable" as const },
  { name: "Anemia", cases: 198, trend: "down" as const },
  { name: "Dengue", cases: 67, trend: "up" as const },
  { name: "Malaria", cases: 43, trend: "down" as const },
];

export const monthlyConsultations = [
  { month: "Oct", consultations: 280 },
  { month: "Nov", consultations: 310 },
  { month: "Dec", consultations: 265 },
  { month: "Jan", consultations: 340 },
  { month: "Feb", consultations: 295 },
  { month: "Mar", consultations: 380 },
];
