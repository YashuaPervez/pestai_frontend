"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function AssistantSettingsForm() {
  const [displayName, setDisplayName] = React.useState("PestBot AI");
  const [systemPrompt, setSystemPrompt] = React.useState(
    "You are a helpful and professional AI receptionist for a pest control company. Your primary goal is to gather customer information, understand their pest issue, and schedule an appointment for a free inspection. Always maintain a friendly and reassuring tone."
  );

  return (
    <div className="space-y-8">
      {/* Assistant Profile Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Assistant Profile</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Set the name your AI receptionist will use in interactions.
        </p>
        <div className="space-y-2">
          <Label htmlFor="displayName">Display Name</Label>
          <Input
            id="displayName"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Enter assistant name"
          />
        </div>
      </div>

      {/* Define Assistant Behavior Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Define Assistant Behavior
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Craft a detailed prompt to guide your AI's responses and personality.
          Be specific!
        </p>
        <div className="space-y-2">
          <Label htmlFor="systemPrompt">System Prompt</Label>
          <Textarea
            id="systemPrompt"
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            placeholder="Enter system prompt"
            className="min-h-[200px] resize-none"
          />
        </div>
      </div>

      {/* Assistant Persona Preview Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Assistant Persona Preview
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          See how your AI receptionist's persona might appear based on the
          current prompt.
        </p>
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">{displayName}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Hello! This is {displayName}. How may I assist you today with your
              pest control needs? I am here to help you schedule a free
              inspection and gather your details.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline">Cancel</Button>
        <Button className="bg-green-600 hover:bg-green-700">
          Save Changes
        </Button>
      </div>
    </div>
  );
}
