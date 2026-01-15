"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Bot, Loader2, Send, Sparkles, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  personalizedPolicyRecommendations,
  type PersonalizedPolicyRecommendationsOutput,
} from "@/ai/flows/personalized-policy-recommendations";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

const formSchema = z.object({
  userSituation: z
    .string()
    .min(20, "Please describe your situation in at least 20 characters.")
    .max(2000, "Your description cannot exceed 2000 characters."),
});

type FormValues = z.infer<typeof formSchema>;

type Message = {
  role: "user" | "assistant" | "system";
  content: string | PersonalizedPolicyRecommendationsOutput;
};

const initialMessage: Message = {
    role: 'system',
    content: "Hello! I'm PolicyPilot. Please describe your current situation, and I'll find government policies and benefits that might help you."
}

export function ChatInterface() {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userSituation: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setMessages((prev) => [...prev, { role: "user", content: values.userSituation }]);

    try {
      const response = await personalizedPolicyRecommendations(values);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      form.reset();
    } catch (error) {
      console.error(error);
      const errorMessage = "I encountered an error trying to find recommendations. Please try again.";
      setMessages((prev) => [...prev, { role: "assistant", content: errorMessage }]);
      toast({
        title: "Error",
        description: "Failed to get recommendations.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <ScrollArea className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-3xl space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                "flex items-start gap-4",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role !== "user" && (
                <Avatar className="h-9 w-9 border">
                  <div className="flex h-full w-full items-center justify-center bg-background">
                    <Logo className="size-6"/>
                  </div>
                </Avatar>
              )}
              
              <div
                className={cn(
                  "max-w-md rounded-lg p-3",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                {typeof message.content === 'string' ? (
                  <p className="whitespace-pre-wrap">{message.content}</p>
                ) : (
                  <div className="space-y-4">
                    <p>Based on your situation, here are some policies that might be relevant:</p>
                    {message.content.recommendations.map(rec => (
                        <Card key={rec.policyName}>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base">{rec.policyName}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <p className="text-muted-foreground">{rec.policyDescription}</p>
                                <div>
                                    <h4 className="font-semibold">Eligibility:</h4>
                                    <p className="text-muted-foreground">{rec.eligibilityCriteria}</p>
                                </div>
                                <Button size="sm" asChild variant="link" className="p-0 h-auto">
                                    <Link href={rec.applicationLink} target="_blank">Learn More & Apply</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                  </div>
                )}
              </div>
                {message.role === "user" && (
                    <Avatar className="h-9 w-9 border">
                        <AvatarFallback><User/></AvatarFallback>
                    </Avatar>
                )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4 justify-start">
                 <Avatar className="h-9 w-9 border">
                  <div className="flex h-full w-full items-center justify-center bg-background">
                    <Logo className="size-6"/>
                  </div>
                </Avatar>
                <div className="max-w-md rounded-lg p-3 bg-muted flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin"/>
                    <p className="text-muted-foreground">Thinking...</p>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t bg-background p-4 md:p-6">
        <div className="mx-auto max-w-3xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-4">
              <FormField
                control={form.control}
                name="userSituation"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I am a single mother of two in Rajasthan, recently lost my job, and need help with housing and food..."
                        className="min-h-[50px] resize-none"
                        {...field}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                if(form.formState.isValid){
                                    form.handleSubmit(onSubmit)();
                                }
                            }
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="icon">
                <Send className="size-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
