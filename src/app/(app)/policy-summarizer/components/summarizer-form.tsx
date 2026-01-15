"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, FileText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  summarizePolicyDocument,
  type SummarizePolicyDocumentOutput,
} from "@/ai/flows/summarize-policy-documents";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  policyDocument: z
    .string()
    .min(100, "Policy document must be at least 100 characters long.")
    .max(10000, "Policy document cannot exceed 10,000 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export function SummarizerForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] =
    useState<SummarizePolicyDocumentOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      policyDocument: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await summarizePolicyDocument(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to summarize the document. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Simplify Policy Documents</CardTitle>
          <CardDescription>
            Paste the text of a complex government policy document below to get a
            simplified, easy-to-understand summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="policyDocument"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Policy Document Text</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste the full text of the policy document here..."
                        className="min-h-[250px] lg:min-h-[400px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide the text of the policy you want to understand.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <Sparkles className="mr-2" />
                    Summarize Now
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Simplified Summary</CardTitle>
          <CardDescription>
            The AI-generated summary of the document will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-4 text-center">
                <Loader2 className="size-12 animate-spin text-primary" />
                <p className="text-muted-foreground">
                  Reading and simplifying the document...
                </p>
              </div>
            )}
            {!isLoading && !result && (
              <div className="flex flex-col items-center justify-center gap-4 text-center">
                <FileText className="size-12 text-muted-foreground/50" />
                <p className="text-muted-foreground">
                  Your summary will be ready shortly.
                </p>
              </div>
            )}
            {result && (
              <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                <p>{result.summary}</p>
              </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
