export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What areas do you currently serve?",
    answer:
      "We operate from Trivandrum, Kochi and Bangalore in India, along with an office in Saudi Arabia. We regularly deliver projects across South India and the wider Gulf region, and we scope out-of-region projects on a case-by-case basis.",
  },
  {
    question: "Do you only install CCTV, or do you handle networking too?",
    answer:
      "Both, and by design. Surveillance, access control and networking share the same underlying infrastructure — cabling, switches, power and bandwidth. We plan and deploy them together so one system doesn't undermine another.",
  },
  {
    question: "How does a project typically begin?",
    answer:
      "Every engagement starts with a site survey, whether the project is a single office or a multi-building campus. We assess existing infrastructure, coverage requirements and constraints before proposing a design — not before.",
  },
  {
    question: "Can you work with our existing cameras, network or access control system?",
    answer:
      "In most cases, yes. We regularly integrate with existing infrastructure, extend older systems and migrate legacy analog setups to IP-based systems in phases that match your budget.",
  },
  {
    question: "What does an Annual Maintenance Contract (AMC) include?",
    answer:
      "Our AMC plans include scheduled preventive maintenance visits, firmware and system health checks, and defined response and resolution SLAs. Comprehensive plans also cover parts and labour for defined categories of failure.",
  },
  {
    question: "Do you provide 24×7 technical support?",
    answer:
      "Yes. Clients under an active AMC or support agreement have access to our technical support desk around the clock, every day of the year.",
  },
  {
    question: "How do you handle large, multi-location rollouts?",
    answer:
      "We assign a dedicated project manager, standardise designs across locations, and phase deployment to minimise disruption — with consistent documentation and reporting across every site.",
  },
  {
    question: "Which brands and equipment do you work with?",
    answer:
      "We are technology-agnostic and design around the right fit for each project, drawing on partnerships with Cisco, Ubiquiti, Hikvision, Dahua, Axis, Bosch, Honeywell and other established manufacturers.",
  },
];
