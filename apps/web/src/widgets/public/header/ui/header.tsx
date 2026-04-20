import { Bell, User } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 border-b border-ton-border flex items-center justify-between px-8 shrink-0">
      <div className="text-sm text-gray-500 font-medium">tonlance.work</div>
      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-white transition-colors cursor-pointer">
          <Bell className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-ton-gray-light border border-ton-border flex items-center justify-center overflow-hidden cursor-pointer hover:border-gray-500 transition-colors">
          <User className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
}