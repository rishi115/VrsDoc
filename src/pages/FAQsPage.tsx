import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is VRS Translink?',
    answer: 'VRS Translink is a comprehensive transportation management system designed to streamline fleet operations, driver coordination, employee transportation, and vendor management. It provides four specialized panels tailored to different user roles.',
  },
  {
    question: 'How do I access my panel?',
    answer: 'After logging into the platform, you will be automatically directed to your assigned panel based on your user role. Company administrators can switch between panels if they have multiple access permissions.',
  },
  {
    question: 'Is the mobile app available for all users?',
    answer: 'The mobile app is primarily designed for drivers, providing features like trip management, navigation, and expense reporting. Employees can also use a mobile web version for booking and tracking their rides.',
  },
  {
    question: 'How does real-time tracking work?',
    answer: 'Our fleet tracking uses GPS devices installed in vehicles that transmit location data every 10 seconds. Fleet managers can view all vehicles on an interactive map, set geofencing alerts, and monitor driver behavior in real-time.',
  },
  {
    question: 'Can I integrate VRS Translink with other systems?',
    answer: 'Yes, VRS Translink provides APIs for integration with HR systems, ERP software, and other enterprise applications. Contact our support team for integration documentation and assistance.',
  },
  {
    question: 'How is billing calculated?',
    answer: 'Billing is calculated automatically based on completed trips and your contracted rate structure. The system supports multiple billing models including per-trip, per-kilometer, monthly subscriptions, and custom arrangements.',
  },
  {
    question: 'What support options are available?',
    answer: 'We offer 24/7 technical support via email and chat. Premium customers have access to phone support and a dedicated account manager. Documentation and video tutorials are also available in the help center.',
  },
  {
    question: 'How do I report issues or request features?',
    answer: 'You can report issues or request new features through the in-app feedback button, by contacting our support team, or by reaching out to your account manager. We actively review all feedback for our product roadmap.',
  },
];

const FAQsPage = () => {
  return (
    <Layout>
      <div className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Header */}
          <div className="mb-12 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <HelpCircle className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about VRS Translink and how to get the most out of the platform.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="rounded-xl border border-border bg-card px-6 data-[state=open]:shadow-card"
                  >
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 max-w-3xl rounded-xl border border-border bg-surface-subtle p-8 text-center"
          >
            <h2 className="mb-2 text-xl font-semibold text-foreground">
              Still have questions?
            </h2>
            <p className="mb-4 text-muted-foreground">
              Our support team is here to help you 24/7.
            </p>
            <a
              href="mailto:support@vrstranslink.com"
              className="inline-flex items-center text-primary font-medium hover:underline"
            >
              Contact Support →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default FAQsPage;
