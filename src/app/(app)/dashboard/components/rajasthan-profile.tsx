import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const profileData = [
  { label: "Projected GSDP (2025-26)", value: "₹19.89L Cr", sub: "16.7% Growth" },
  { label: "Targeted Fiscal Deficit", value: "4.3% of GSDP", sub: "Above Median" },
  { label: "Debt-to-GSDP Ratio", value: "35.3%", sub: "Higher than median" },
  { label: "Literacy Rate", value: "66.1%", sub: "National: 73%" },
  { label: "Unemployment Rate (22-23)", value: "4.4%", sub: "National: 3.2%" },
  { label: "Per Capita GSDP (23-24)", value: "₹1,87,454", sub: "India: ₹2,15,935" },
];

export function RajasthanProfile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Rajasthan Profile (2024-2026)</CardTitle>
        <CardDescription>Fiscal & Socio-Economic Indicators</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {profileData.map((item) => (
            <li key={item.label} className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.sub}</span>
              </div>
              <Badge variant="secondary" className="text-sm font-semibold">{item.value}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
