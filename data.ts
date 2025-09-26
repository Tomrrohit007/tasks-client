export const services: { title: string; href: string; description: string }[] =
  [
    {
      title: "Digital Marketing",
      href: "/services/digital-marketing",
      description:
        "Comprehensive online marketing strategies that drive traffic, engagement, and conversions across all digital channels.",
    },
    {
      title: "Business Consulting",
      href: "/services/business-consulting",
      description:
        "Strategic guidance and expert insights to optimize operations and accelerate business growth.",
    },
    {
      title: "Financial Planning",
      href: "/services/financial-planning",
      description:
        "Professional financial advisory services including budgeting, investment strategies, and risk management solutions.",
    },
    {
      title: "HR Solutions",
      href: "/services/hr-solutions",
      description:
        "Complete human resources management including recruitment, training, and employee development programs.",
    },
    {
      title: "IT Support",
      href: "/services/it-support",
      description:
        "Technical support and infrastructure management to keep your business systems running smoothly and securely.",
    },
    {
      title: "Legal Services",
      href: "/services/legal-services",
      description:
        "Professional legal counsel covering business law, contracts, compliance, and regulatory requirements for enterprises.",
    },
    {
      title: "Project Management",
      href: "/services/project-management",
      description:
        "End-to-end project coordination and delivery services ensuring timely completion within budget and scope.",
    },
    {
      title: "Data Analytics",
      href: "/services/data-analytics",
      description:
        "Advanced data analysis and business intelligence solutions to drive informed decision-making and strategic planning.",
    },
    {
      title: "Supply Chain Management",
      href: "/services/supply-chain",
      description:
        "Optimization of procurement, logistics, and inventory management to reduce costs and improve efficiency.",
    },
    {
      title: "Customer Support",
      href: "/services/customer-support",
      description:
        "Multi-channel customer service solutions including helpdesk, live chat, and support ticket management systems.",
    },
    {
      title: "Brand Development",
      href: "/services/brand-development",
      description:
        "Creative branding services including logo design, brand identity, and comprehensive marketing collateral development.",
    },
    {
      title: "Cybersecurity",
      href: "/services/cybersecurity",
      description:
        "Comprehensive security solutions protecting your business from cyber threats, data breaches, and compliance violations.",
    },
  ];

export type ListItemsProps = {
  title: string;
  items?: string[];
};

export const listItems: ListItemsProps[] = [
  {
    title: "Consulting Services",
    items: [
      "Strategy Development",
      "Process Optimization",
      "Market Research",
      "Business Planning",
    ],
  },
  {
    title: "Software Development",
    items: [
      "Web Applications",
      "Mobile Apps",
      "Custom Software",
      "API Integration",
    ],
  },
  {
    title: "Digital Marketing",
    items: [
      "SEO Optimization",
      "Social Media Marketing",
      "Email Campaigns",
      "Content Marketing",
    ],
  },
  {
    title: "Sales Support",
    items: [
      "Lead Generation",
      "CRM Implementation",
      "Sales Training",
      "Performance Analytics",
    ],
  },
  {
    title: "Human Resources",
    items: [
      "Recruitment Services",
      "Employee Training",
      "Performance Reviews",
      "Benefits Administration",
    ],
  },
];
