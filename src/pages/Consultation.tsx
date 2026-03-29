import { useState } from "react";
import { Mic, MicOff, Sparkles, AlertTriangle, Volume2 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { sampleTranscript, sampleAIOutput } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";

const Consultation = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiOutput, setAiOutput] = useState<typeof sampleAIOutput | null>(null);
  const [lowLiteracy, setLowLiteracy] = useState(false);

  const handleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTranscript("");
      setAiOutput(null);
      // Simulate transcript appearing
      let index = 0;
      const lines = sampleTranscript.split("\n");
      const interval = setInterval(() => {
        if (index < lines.length) {
          setTranscript((prev) => (prev ? prev + "\n" + lines[index] : lines[index]));
          index++;
        } else {
          clearInterval(interval);
          setIsRecording(false);
        }
      }, 800);
    } else {
      setIsRecording(false);
    }
  };

  const handleGenerateAI = () => {
    setAiOutput(sampleAIOutput);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">AI Consultation</h1>
            <p className="text-sm text-muted-foreground mt-1">Record patient conversation and generate clinical insights</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLowLiteracy(!lowLiteracy)}
              className={lowLiteracy ? "border-accent text-accent" : ""}
            >
              {lowLiteracy ? "✅ Low Literacy Mode" : "Enable Low Literacy Mode"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recording Panel */}
          <div className="space-y-4">
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <button
                onClick={handleRecord}
                className={`mx-auto h-24 w-24 rounded-full flex items-center justify-center transition-all ${
                  isRecording
                    ? "bg-destructive/10 border-2 border-destructive animate-pulse-soft"
                    : "bg-primary/10 border-2 border-primary/30 hover:border-primary hover:bg-primary/20"
                }`}
              >
                {isRecording ? (
                  <MicOff className="h-10 w-10 text-destructive" />
                ) : (
                  <Mic className="h-10 w-10 text-primary" />
                )}
              </button>
              <p className="mt-4 text-sm font-medium text-foreground">
                {isRecording ? "Recording... Tap to stop" : "Tap to start recording"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Supports Hindi, English, and mixed-language consultations
              </p>
            </div>

            {/* Transcript */}
            <div className="bg-card rounded-xl border border-border p-5">
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Live Transcript</h3>
              <div className="min-h-[200px] max-h-[300px] overflow-auto bg-muted/30 rounded-lg p-4">
                {transcript ? (
                  <pre className="text-sm text-foreground whitespace-pre-wrap font-body leading-relaxed">{transcript}</pre>
                ) : (
                  <p className="text-sm text-muted-foreground italic">Transcript will appear here when recording starts...</p>
                )}
              </div>
              {transcript && !aiOutput && (
                <Button onClick={handleGenerateAI} className="mt-4 w-full gradient-primary text-primary-foreground gap-2">
                  <Sparkles className="h-4 w-4" />
                  Generate AI Clinical Output
                </Button>
              )}
            </div>
          </div>

          {/* AI Output Panel */}
          <AnimatePresence>
            {aiOutput && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                {/* Risk Alerts */}
                {aiOutput.riskAlerts.length > 0 && (
                  <div className="rounded-xl bg-destructive/5 border border-destructive/20 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <h3 className="font-semibold text-sm text-destructive">AI Risk Alerts</h3>
                    </div>
                    <ul className="space-y-1">
                      {aiOutput.riskAlerts.map((alert, i) => (
                        <li key={i} className="text-xs text-foreground/80 flex items-start gap-2">
                          <span className="text-destructive mt-0.5">•</span> {alert}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Symptoms */}
                <div className="bg-card rounded-xl border border-border p-5">
                  <h3 className="font-display font-semibold text-sm text-foreground mb-3">Extracted Symptoms</h3>
                  <div className="flex flex-wrap gap-2">
                    {aiOutput.symptoms.map((s, i) => (
                      <Badge key={i} variant="secondary" className="text-xs py-1">{s}</Badge>
                    ))}
                  </div>
                </div>

                {/* Diagnosis */}
                <div className="bg-card rounded-xl border border-border p-5">
                  <h3 className="font-display font-semibold text-sm text-foreground mb-2">AI Diagnosis</h3>
                  <p className="text-sm text-foreground leading-relaxed">{aiOutput.diagnosis}</p>
                </div>

                {/* Suggested Tests */}
                <div className="bg-card rounded-xl border border-border p-5">
                  <h3 className="font-display font-semibold text-sm text-foreground mb-3">Suggested Tests</h3>
                  <div className="flex flex-wrap gap-2">
                    {aiOutput.suggestedTests.map((t, i) => (
                      <Badge key={i} variant="outline" className="text-xs py-1">{t}</Badge>
                    ))}
                  </div>
                </div>

                {/* Low Literacy Mode */}
                {lowLiteracy && (
                  <div className="bg-accent/5 rounded-xl border border-accent/20 p-5">
                    <h3 className="font-display font-semibold text-sm text-accent mb-3">Patient Instructions (Low Literacy)</h3>
                    {aiOutput.suggestedPrescription.map((p, i) => (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-accent/10 last:border-0">
                        <div className="text-2xl">💊</div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-foreground">{p.medicine}</p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                            <span>🌞 Morning</span>
                            <span>🌙 Night</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="gap-1 text-xs text-accent">
                          <Volume2 className="h-3.5 w-3.5" />
                          Play
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Navigate to prescription */}
                <Button
                  className="w-full gradient-primary text-primary-foreground"
                  onClick={() => window.location.href = "/prescription"}
                >
                  Generate Prescription →
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Consultation;
