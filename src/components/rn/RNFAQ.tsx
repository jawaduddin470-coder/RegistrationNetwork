import React from "react";
import RNAccordion from "./RNAccordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface RNFAQProps {
  items: FAQItem[];
  className?: string;
}

export default function RNFAQ({ items, className }: RNFAQProps) {
  const accordionItems = items.map((item) => ({
    title: item.question,
    content: item.answer,
  }));

  return <RNAccordion items={accordionItems} className={className} />;
}
