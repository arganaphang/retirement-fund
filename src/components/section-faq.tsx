import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";

export default function SectionFAQ() {
  return (
    <Section title="FAQ" containerClassName="col-span-full">
      <Card className="w-full shadow-none ring-0">
        <main className="w-full min-h-full grid place-content-center">
          <h1>Maintenance 🚧</h1>
        </main>
      </Card>
    </Section>
  );
}
