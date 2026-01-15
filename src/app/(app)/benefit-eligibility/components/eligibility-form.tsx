"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2, Sparkles } from "lucide-react";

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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  determineBenefitEligibility,
  type DetermineBenefitEligibilityOutput,
} from "@/ai/flows/determine-benefit-eligibility";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  age: z.coerce.number().min(0, "Age cannot be negative."),
  income: z.coerce.number().min(0, "Income cannot be negative."),
  familySize: z.coerce.number().min(1, "Family size must be at least 1."),
  location: z.string().min(2, "Location is required."),
  employmentStatus: z.enum(["employed", "unemployed", "retired", "student"]),
  housingStatus: z.enum([
    "homeowner",
    "renter",
    "living-with-family",
    "homeless",
  ]),
});

type FormValues = z.infer<typeof formSchema>;

export function EligibilityForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] =
    useState<DetermineBenefitEligibilityOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 35,
      income: 50000,
      familySize: 3,
      location: "Rajasthan, India",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await determineBenefitEligibility(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to determine eligibility. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Check Eligibility</CardTitle>
            <CardDescription>
              Fill in your details to discover government benefits you may be
              eligible for.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Your age" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="income"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Annual Income (USD)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 50000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="familySize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Family Size</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 4" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Rajasthan, India" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="employmentStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Employment Status</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="employed">Employed</SelectItem>
                          <SelectItem value="unemployed">Unemployed</SelectItem>
                          <SelectItem value="retired">Retired</SelectItem>
                          <SelectItem value="student">Student</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="housingStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Housing Status</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="homeowner">Homeowner</SelectItem>
                          <SelectItem value="renter">Renter</SelectItem>
                          <SelectItem value="living-with-family">
                            Living with family
                          </SelectItem>
                          <SelectItem value="homeless">Homeless</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Check Now"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle>Eligible Benefits</CardTitle>
            <CardDescription>
              Based on your information, you may be eligible for the following benefits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <Loader2 className="size-12 animate-spin text-primary" />
                <p className="text-muted-foreground">
                  Our AI is analyzing your information...
                </p>
              </div>
            )}
            {!isLoading && !result && (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <Sparkles className="size-12 text-muted-foreground/50" />
                <p className="text-muted-foreground">
                  Your results will appear here.
                </p>
              </div>
            )}
            {result && result.eligibleBenefits.length > 0 && (
              <Accordion type="single" collapsible className="w-full">
                {result.eligibleBenefits.map((benefit) => (
                  <AccordionItem value={benefit.name} key={benefit.name}>
                    <AccordionTrigger className="font-semibold text-primary">
                      {benefit.name}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      <p>{benefit.description}</p>
                      <div>
                        <h4 className="font-semibold">Requirements:</h4>
                        <p className="text-muted-foreground">
                          {benefit.eligibilityRequirements}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
            {result && result.eligibleBenefits.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                    <p className="text-muted-foreground">
                        No specific benefits found based on the provided information.
                    </p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
