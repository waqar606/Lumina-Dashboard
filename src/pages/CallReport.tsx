import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Filter, Star, Check, X, User, Play, Pause, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import bot from "@/images/Bot.png";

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
  isIncoming: boolean; 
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
      { id: 1, duration: "17:12", timestamp: "0:20", isIncoming: true },
      { id: 2, duration: "17:12", timestamp: "0:07", isIncoming: false },
      { id: 3, duration: "17:12", timestamp: "0:07", isIncoming: false },
      { id: 4, duration: "17:12", timestamp: "0:20", isIncoming: true },
      { id: 5, duration: "17:12", timestamp: "0:07", isIncoming: false },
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

        {/* Desktop Table - Hidden on mobile */}
        <div className="hidden md:block bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left">
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Customer Name
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Start Date/Time
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Duration
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Handled By
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Type
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    CSAT
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground">
                    Escalated
                  </th>
                  <th className="px-4 py-3 text-sm font-semibold text-foreground"></th>
                </tr>
              </thead>
              <tbody>
                {callRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-border hover:bg-secondary/30 transition-colors"
                  >
                    <td className="px-4 py-3 text-sm text-foreground">
                      {record.customerName}
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">
                      {record.startDateTime}
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">
                      {record.duration}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                          <img src= {bot} alt="Bot" className="w-12 h-auto"/>
                        </div>
                        <span className="text-sm text-foreground">
                          {record.handledBy}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 text-success">
                        <Phone size={14} className="text-success" />
                        <span className="text-sm text-foreground">
                          {record.type}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">
                      {record.status}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < record.csat
                                ? "fill-warning text-warning"
                                : "text-muted"
                            }
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Check size={18} className="text-success" strokeWidth={4}/>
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

        {/* Mobile Card Layout - Visible only on mobile */}
        <div className="md:hidden space-y-3">
          {callRecords.map((record) => (
            <div
              key={record.id}
              className="bg-card border border-border rounded-lg p-4 space-y-3"
            >
              {/* Customer Name & Status */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">
                    {record.customerName}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {record.startDateTime}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone size={12} className="text-success" />
                  <span className="text-xs text-foreground">{record.type}</span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-foreground font-medium">{record.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p className="text-foreground font-medium">{record.status}</p>
                </div>
              </div>

              {/* Handler & CSAT */}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center overflow-hidden">
                    <img src="/Bot.png" alt="Bot" className="w-8 h-auto"/>
                  </div>
                  <span className="text-sm text-foreground">
                    {record.handledBy}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < record.csat
                            ? "fill-warning text-warning"
                            : "text-muted"
                        }
                      />
                    ))}
                  </div>
                  {record.escalated && (
                    <Check size={16} className="text-success" strokeWidth={3}/>
                  )}
                </div>
              </div>

              {/* View Detail Button */}
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs"
                onClick={() => setSelectedRecord(record)}
              >
                View Detail
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Dialog - Responsive */}
      <Dialog open={!!selectedRecord} onOpenChange={() => setSelectedRecord(null)}>
        <DialogContent className="max-w-5xl w-[95vw] sm:w-full max-h-[90vh] overflow-hidden flex flex-col bg-card p-0">
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Left Side - User Info */}
            <div className="w-full md:w-80 bg-muted/30 border-b md:border-b-0 md:border-r border-border p-4 md:p-6">
              <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">User Name</label>
                  <p className="text-sm font-medium text-foreground">Sara Malik</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Duration</label>
                  <p className="text-sm font-medium text-foreground">08 min</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="text-xs text-muted-foreground">User Email</label>
                  <p className="text-sm font-medium text-foreground break-all">
                    Saramalik123@gmail.com
                  </p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="text-xs text-muted-foreground">User Phone</label>
                  <p className="text-sm font-medium text-foreground">0331-0226702</p>
                </div>
              </div>
            </div>

            {/* Right Side - Recordings */}
            <div className="flex-1 flex flex-col py-2 md:py-4 bg-muted/30">
              {/* Recordings List */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-4 md:space-y-6">
                {selectedRecord?.recordings.map((recording) => (
                  <div
                    key={recording.id}
                    className={`flex items-start gap-2 sm:gap-3 ${
                      recording.isIncoming ? "flex-row" : "flex-row-reverse"
                    }`}
                  >
                    {/* Avatar */}
                    <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      {recording.isIncoming ? (
                        <User className="w-4 h-4 sm:w-6 sm:h-6 text-muted-foreground" />
                      ) : (
                        <img src="/Bot.png" alt="Bot" className="w-6 h-6 sm:w-9 sm:h-9"/>
                      )}
                    </div>

                    {/* Voice Message Container */}
                    <div
                      className={`flex items-center gap-2 sm:gap-3 bg-muted/40 rounded-2xl px-3 py-2 sm:px-4 sm:py-3 max-w-[85%] sm:max-w-[70%] ${
                        recording.isIncoming ? "rounded-tl-none" : "rounded-tr-none"
                      }`}
                    >
                      {/* Play/Pause Button */}
                      <button
                        onClick={() =>
                          setPlayingId(playingId === recording.id ? null : recording.id)
                        }
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-accent transition-colors flex-shrink-0"
                      >
                        {playingId === recording.id ? (
                          <Pause className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
                        ) : (
                          <Play className="w-4 h-4 sm:w-5 sm:h-5 text-foreground ml-0.5" />
                        )}
                      </button>

                      {/* Waveform */}
                      <div className="flex-1 min-w-[140px] sm:min-w-[200px]">
                        <div className="relative h-8 sm:h-10 flex items-center">
                          <div className="flex items-center justify-start gap-0.5 w-full">
                            {Array(30)
                              .fill(0)
                              .map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-0.5 sm:w-1 rounded-full transition-all ${
                                    playingId === recording.id && i < 10
                                      ? "bg-primary"
                                      : "bg-foreground/30"
                                  }`}
                                  style={{
                                    height: `${Math.random() * 20 + 6}px`,
                                  }}
                                />
                              ))}
                          </div>
                        </div>
                        <div className="flex justify-between mt-1 text-[10px] sm:text-xs text-muted-foreground">
                          <span>{recording.timestamp}</span>
                          <span>{recording.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default CallReport;