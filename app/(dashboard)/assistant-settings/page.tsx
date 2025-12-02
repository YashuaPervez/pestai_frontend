import { AssistantSettingsForm } from "@/components/assistant-settings-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assistant Settings | Pest Pal",
  description: "Configure your AI receptionist settings",
};

export default function AssistantSettingsPage() {
  return (
    <div className="p-8 space-y-8 max-w-[1240px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Assistant Settings
          </h1>
          <p className="text-muted-foreground">
            Personalize your AI receptionist's name and define its interaction
            behavior.
          </p>
        </div>
      </div>

      <AssistantSettingsForm />
    </div>
  );
}
