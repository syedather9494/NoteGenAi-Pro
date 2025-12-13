import { GraduationCap } from "lucide-react";

export default function AppLogo() {
  return (
    <div className="flex items-center gap-3 p-2">
      <div className="bg-primary/20 text-primary p-2 rounded-lg">
        <GraduationCap className="w-6 h-6" />
      </div>
      <h2 className="font-semibold text-lg text-foreground group-data-[collapsible=icon]:hidden">
        NoteGenAi 2.0
      </h2>
    </div>
  );
}
