import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Filter, Star, Check, X, User, Play, Pause, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

interface CallRecord {
  id: number;
  customerName: string;
  startDateTime: string;
  duration: string;
  handledBy: string;
  type: string;
  status: string;
  csat: number;
  escalated: boolean;
  recordings: CallRecording[];
}

interface CallRecording {
  id: number;
  duration: string;
  timestamp: string;
}

const CallReport = () => {
  const [selectedRecord, setSelectedRecord] = useState<CallRecord | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);

  const callRecords: CallRecord[] = Array.from({ length: 14 }, (_, i) => ({
    id: i + 1,
    customerName: "Sara Malik",
    startDateTime: "15-Sep 10:45 AM",
    duration: "08 Min",
    handledBy: "Bot",
    type: "Incoming/Outgoing",
    status: "Call Completed",
    csat: 4,
    escalated: true,
    recordings: [
      { id: 1, duration: "17:12", timestamp: "0:20" },
      { id: 2, duration: "17:12", timestamp: "0:07" },
      { id: 3, duration: "17:12", timestamp: "0:07" },
      { id: 4, duration: "17:12", timestamp: "0:20" },
      { id: 5, duration: "17:12", timestamp: "0:07" },
    ],
  }));

  return (
    <DashboardLayout title="Call Report">
      <div className="space-y-4">
        {/* Filter Button */}
        <div>
          <Button variant="outline" className="gap-2">
            <Filter size={16} />
            Filter
          </Button>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left">
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Customer Name</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Start Date/Time</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Duration</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Handled By</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Type</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Status</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">CSAT</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">Escalated</th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground"></th>
                </tr>
              </thead>
              <tbody>
                {callRecords.map((record) => (
                  <tr key={record.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 text-sm text-foreground">{record.customerName}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.startDateTime}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.duration}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                          <User size={14} className="text-muted-foreground" />
                        </div>
                        <span className="text-sm text-foreground">{record.handledBy}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 text-success">
                        <Phone size={14} className="text-success" />
                        <span className="text-sm text-foreground">{record.type}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{record.status}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <Star key={i} size={14} className={i < record.csat ? "fill-warning text-warning" : "text-muted"} />
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Check size={18} className="text-success" />
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs"
                        onClick={() => setSelectedRecord(record)}
                      >
                        View Detail
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedRecord} onOpenChange={() => setSelectedRecord(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col bg-card">
          <DialogHeader className="border-b border-border pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Filter size={20} className="text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">User Name</div>
                  <div className="font-semibold text-foreground">Sara Malik</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">User Email</div>
                  <div className="text-sm text-foreground">Saramalik123@gmail.com</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">User Phone</div>
                  <div className="text-sm text-foreground">0331-0226702</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Duration</div>
                  <div className="text-sm text-foreground">08 min</div>
                </div>
              </div>
              {/* <button onClick={() => setSelectedRecord(null)} className="text-destructive hover:bg-destructive/10 p-2 rounded-full">
                <X size={20} />
              </button> */}
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto py-6 px-4">
            <div className="space-y-4 max-w-3xl mx-auto">
              {selectedRecord?.recordings.map((recording) => (
                <div key={recording.id} className="bg-secondary/50 rounded-lg p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={20} className="text-muted-foreground" />
                  </div>
                  <button
                    onClick={() => setPlayingId(playingId === recording.id ? null : recording.id)}
                    className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
                  >
                    {playingId === recording.id ? <Pause size={20} /> : <Play size={20} />}
                  </button>
                  <div className="flex-1 flex items-center gap-3">
                    {/* Waveform visualization */}
                    <div className="flex-1 flex items-center gap-0.5 h-12">
                      {Array.from({ length: 60 }).map((_, i) => {
                        const height = Math.random() * 100;
                        return (
                          <div
                            key={i}
                            className="flex-1 bg-primary/70 rounded-full transition-all"
                            style={{ height: `${height}%`, minWidth: "2px" }}
                          />
                        );
                      })}
                    </div>
                    <div className="flex flex-col items-end text-xs text-muted-foreground flex-shrink-0">
                      <span>{recording.timestamp}</span>
                      <span>{recording.duration}</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">🤖</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4 flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm">
              <span className="text-muted-foreground">Sara Malik</span>
              <span className="text-muted-foreground">15-Sep 10:45 AM</span>
              <span className="text-muted-foreground">08 Min</span>
              <div className="flex items-center gap-2">
                <User size={16} className="text-muted-foreground" />
                <span className="text-foreground">Bot</span>
              </div>
              <div className="flex items-center gap-2 text-success">
                <Phone size={14} className="text-success" />
                <span className="text-foreground">Incoming/Outgoing</span>
              </div>
              <span className="text-foreground">Call Completed</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-warning text-warning" />
                ))}
              </div>
              <Check size={18} className="text-success" />
              <Button variant="outline" size="sm">
                View Detail
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default CallReport;
