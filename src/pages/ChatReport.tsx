import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Filter, Star, Check, X, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";

interface ChatRecord {
  id: number;
  customerName: string;
  startDateTime: string;
  duration: string;
  handledBy: string;
  type: string;
  status: string;
  csat: number;
  escalated: boolean;
  messages: ChatMessage[];
}

interface ChatMessage {
  id: number;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const ChatReport = () => {
  const [selectedRecord, setSelectedRecord] = useState<ChatRecord | null>(null);

  const chatRecords: ChatRecord[] = Array.from({ length: 14 }, (_, i) => ({
    id: i + 1,
    customerName: "Sara Malik",
    startDateTime: "15-Sep 10:45 AM",
    duration: "08 Min",
    handledBy: "Bot",
    type: "Chat",
    status: "Bot Handled",
    csat: i % 2 === 0 ? 4 : 3,
    escalated: true,
    messages: [
      {
        id: 1,
        sender: "user",
        text: "I installed a few chrome extensions and update zoom",
        timestamp: "4:29PM",
      },
      {
        id: 2,
        sender: "bot",
        text: "Chrome Extensions... The Usual suspects\nLet's try this:\n\n01 - Disable unnecessary extensions\n02 - Clear browser cache\n03 - Restart your laptop",
        timestamp: "4:29PM",
      },
      {
        id: 3,
        sender: "bot",
        text: "Also, how's your disk space looking?",
        timestamp: "4:29PM",
      },
      {
        id: 4,
        sender: "user",
        text: "Pretty Full. Like 12GB left on a 256GB SSD.",
        timestamp: "4:29PM",
      },
      {
        id: 5,
        sender: "bot",
        text: "Yes, your laptop's gasping a space. Try cleaning up large file or offloading to cloud.",
        timestamp: "4:29PM",
      },
      {
        id: 6,
        sender: "bot",
        text: "I can guide you for offloading to cloud...",
        timestamp: "4:29PM",
      }
    ],
  }));

  return (
    <DashboardLayout title="Chat Report">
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
                {chatRecords.map((record) => (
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
                          <img src="/Bot.png" alt="Bot" className="w-12 h-auto"/>
                        </div>
                        <span className="text-sm text-foreground">
                          {record.handledBy}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 text-success">
                        <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center">
                          <span className="text-xs text-black">💬</span>
                        </div>
                        <span className="text-sm">{record.type}</span>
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
                      <Check size={18} className="text-success" strokeWidth={4} />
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

      <Dialog
        open={!!selectedRecord}
        onOpenChange={() => setSelectedRecord(null)}
      >
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-hidden flex flex-col bg-card p-0">
          <div className="flex flex-1 overflow-hidden">
            {/* Left Side - User Info Card */}
            <div className="w-80 border-r border-border bg-muted/30 p-3 flex flex-col">
              <div className="rounded-lg p-6 space-y-4 h-[100%]">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">
                    User Name
                  </div>
                  <div className="font-semibold text-foreground">
                    Sara Malik
                  </div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground mb-1">
                    User Email
                  </div>
                  <div className="text-sm text-foreground">
                    Saramalik123@gmail.com
                  </div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground mb-1">
                    User Phone
                  </div>
                  <div className="text-sm text-foreground">0331-0226702</div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground mb-1">
                    Duration
                  </div>
                  <div className="text-sm text-foreground">08 min</div>
                </div>
              </div>
            </div>

            {/* Right Side - Chat Messages */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Chat Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 bg-muted/30">
                <div className="space-y-4 max-w-4xl">
                  {selectedRecord?.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-2xl rounded-lg p-4 ${
                          message.sender === "user"
                            ? "bg-muted/50 ml-auto"
                            : "bg-muted"
                        }`}
                      >
                        <div className="text-sm text-foreground whitespace-pre-line">
                          {message.text}
                        </div>
                        <div className="text-xs text-muted-foreground mt-2 text-right">
                          {message.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ChatReport;
