import { NuqsAdapter } from "nuqs/adapters/react";
import { SectionWrapper } from "@/components/section";
import SectionCalculator from "@/components/section-form";
import SectionChart from "@/components/section-chart";
import SectionResult from "@/components/section-result";
import SectionFAQ from "./components/section-faq";
import SectionLearning from "./components/section-learning";

export default function App() {
  return (
    <NuqsAdapter>
      <SectionWrapper>
        <SectionCalculator />
        <SectionChart />
        <SectionResult />
        <SectionLearning />
        <SectionFAQ />
      </SectionWrapper>
    </NuqsAdapter>
  );
}
