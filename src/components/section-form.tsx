import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Minus, Plus } from "lucide-react";
import { useRetirementState } from "./url-state";
import { formatRupiah } from "@/lib/utils";

export default function SectionCalculator() {
  const [
    { current_age, retire_age, inflation_rate, return_rate, monthly_expense },
    setRetirementState,
  ] = useRetirementState();

  return (
    <Section title="Form">
      <Card className="w-full ring-0 shadow-none">
        <CardContent>
          <form action="/">
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="current-age">Current Age</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="current-age"
                      value={current_age}
                      type="number"
                      onChange={(event) =>
                        setRetirementState({
                          current_age: Number(event.target.value),
                        })
                      }
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        aria-label="Decrement"
                        title="Decrement"
                        size="icon-xs"
                        onClick={() => {
                          setRetirementState((prev) => ({
                            current_age: prev.current_age - 1,
                          }));
                        }}
                      >
                        <Minus />
                      </InputGroupButton>
                      <InputGroupButton
                        aria-label="Increment"
                        title="Increment"
                        size="icon-xs"
                        onClick={() => {
                          setRetirementState((prev) => ({
                            current_age: prev.current_age + 1,
                          }));
                        }}
                      >
                        <Plus />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
                <Field>
                  <FieldLabel htmlFor="retirement-age">
                    Retirement Age
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="current-age"
                      value={retire_age}
                      type="number"
                      onChange={(event) =>
                        setRetirementState({
                          retire_age: Number(event.target.value),
                        })
                      }
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        aria-label="Decrement"
                        title="Decrement"
                        size="icon-xs"
                        onClick={() => {
                          setRetirementState((prev) => ({
                            retire_age: prev.retire_age - 1,
                          }));
                        }}
                      >
                        <Minus />
                      </InputGroupButton>
                      <InputGroupButton
                        aria-label="Increment"
                        title="Increment"
                        size="icon-xs"
                        onClick={() => {
                          setRetirementState((prev) => ({
                            retire_age: prev.retire_age + 1,
                          }));
                        }}
                      >
                        <Plus />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="inflation-rate">
                    Inflation Rate <span className="text-red-500">(%)</span>
                  </FieldLabel>
                  <Input
                    id="inflation-rate"
                    type="number"
                    required
                    disabled
                    value={inflation_rate}
                    onChange={(event) =>
                      setRetirementState({
                        inflation_rate: Number(event.target.value),
                      })
                    }
                  />
                  {/* TODO: add tooltip why 4 -> 4% rule */}
                </Field>
                <Field>
                  <FieldLabel htmlFor="return">
                    Return Rate <span className="text-red-500">(%)</span>
                  </FieldLabel>
                  <Input
                    id="return-rate"
                    type="number"
                    required
                    value={return_rate}
                    onChange={(event) =>
                      setRetirementState({
                        return_rate: Number(event.target.value),
                      })
                    }
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="monthly-expense">
                  Monthly Expense
                </FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="monthly-expense"
                    type="number"
                    required
                    value={monthly_expense}
                    onChange={(event) =>
                      setRetirementState({
                        monthly_expense: Number(event.target.value),
                      })
                    }
                  />
                </InputGroup>
                <FieldDescription>
                  {formatRupiah(monthly_expense)}
                </FieldDescription>
              </Field>
              <Field orientation="horizontal">
                <Button variant="destructive" type="submit">
                  Reset
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </Section>
  );
}
