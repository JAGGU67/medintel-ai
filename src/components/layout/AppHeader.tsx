import { Bell, Search, WifiOff } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function AppHeader() {
  const [isOffline] = useState(false);

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 gap-4 shrink-0">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Smart search... e.g. 'Ramesh last visit'"
            className="pl-9 w-72 h-9 bg-muted/50 border-0 text-sm focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isOffline && (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30 text-xs gap-1.5 py-1">
            <WifiOff className="h-3 w-3" />
            Offline – syncing later
          </Badge>
        )}

        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="h-[18px] w-[18px] text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>
      </div>
    </header>
  );
}
