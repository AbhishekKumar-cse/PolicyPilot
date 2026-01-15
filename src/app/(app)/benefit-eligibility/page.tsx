import { Header } from "@/components/header";
import { EligibilityForm } from "./components/eligibility-form";

export default function BenefitEligibilityPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Benefit Eligibility" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <EligibilityForm />
      </main>
    </div>
  );
}
