import { Section } from "@/components/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronsUpDown } from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import { calculateFullRetirementPlan } from "@/lib/calculator";
import { Button } from "@/components/ui/button";
import { useRetirementState } from "./url-state";

export default function SectionResult() {
  const [
    {
      current_age,
      retire_age,
      inflation_rate,
      return_rate,
      growth_rate,
      monthly_expense,
      current_balance,
    },
  ] = useRetirementState();

  const calculate = calculateFullRetirementPlan({
    current_age,
    retire_age,
    inflation_rate: inflation_rate / 100,
    return_rate: return_rate / 100,
    growth_rate: growth_rate / 100,
    monthly_expense,
    current_balance: current_balance,
    withdrawal_rate: 4 / 100, // 4% Rule
  });

  return (
    <Section title="Result" containerClassName="col-span-full">
      <Card className="w-full shadow-none ring-0">
        <CardHeader>
          <CardTitle>You have to collect</CardTitle>
        </CardHeader>
        <CardContent>
          <h1 className="text-2xl underline">
            {formatRupiah(calculate.targetFund)}
          </h1>
        </CardContent>
      </Card>
      <Card className="w-full shadow-none ring-0">
        <Section title="Detail Monthly Saving per Year">
          <Collapsible className="w-full">
            <CollapsibleTrigger className="w-full cursor-pointer">
              <div className="w-full flex justify-between items-center mb-8 px-2">
                <span className="text-xs">
                  A list of your saving Schedules.
                </span>
                <Button variant="ghost" size="icon" className="size-8">
                  <ChevronsUpDown />
                  <span className="sr-only">Toggle</span>
                </Button>
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-25">Year</TableHead>
                    <TableHead>Monthly Saving</TableHead>
                    <TableHead>Yearly Saving</TableHead>
                    <TableHead className="text-right">
                      Balance End of Year
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {calculate.schedules.map((schedule) => (
                    <TableRow key={schedule.year}>
                      <TableCell className="font-medium">
                        {schedule.year}
                      </TableCell>
                      <TableCell>
                        {formatRupiah(schedule.monthlySaving)}
                      </TableCell>
                      <TableCell>
                        {formatRupiah(schedule.yearlySaving)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatRupiah(schedule.balanceEndYear)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3}>Total</TableCell>
                    <TableCell className="text-right">
                      {formatRupiah(calculate.targetFund)}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </CollapsibleContent>
          </Collapsible>
        </Section>
      </Card>
    </Section>
  );
}
