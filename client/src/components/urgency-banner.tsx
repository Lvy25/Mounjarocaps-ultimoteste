import { AlertTriangle } from "lucide-react";

export default function UrgencyBanner() {
  return (
    <div className="bg-red-600 text-center py-3 px-6 text-sm font-semibold animate-pulse">
      <AlertTriangle className="inline w-4 h-4 mr-2" />
      🔥 RESTAM APENAS 6 VAGAS - PODE ACABAR A QUALQUER MOMENTO! 🔥
    </div>
  );
}
