import { Metadata } from "next";
import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "RESUME — Mohammad Rihan MR",
  description:
    "Curriculum Vitae of Mohammad Rihan MR — B.E. Artificial Intelligence & Machine Learning student, Web Developer, and AI/ML Intern candidate.",
};

export default function ResumePage() {
  return <ResumeView />;
}
