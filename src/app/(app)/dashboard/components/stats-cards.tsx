import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Users, DollarSign, Globe, Briefcase } from "lucide-react"

const stats = [
  {
    title: "Uncovered Individuals",
    value: "2.0 Billion",
    description: "Concentrated in Africa and South Asia",
    icon: Users,
  },
  {
    title: "Economic Multiplier",
    value: "$2.50",
    description: "Per $1 transferred to a poor household",
    icon: DollarSign,
  },
  {
    title: "Global Financing (Social Prot.)",
    value: "$29.5 Billion",
    description: "From World Bank, $15.5B via IDA",
    icon: Globe,
  },
  {
    title: "Unmet Employment Demand",
    value: "1.9 Crore Workers",
    description: "MGNREGA 2024-25 in India",
    icon: Briefcase,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
