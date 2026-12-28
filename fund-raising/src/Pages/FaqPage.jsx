import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "How do I start fundraising?",
    answer: "Open an example campaign and choose a fictional amount. No profile or personal information is required."
  },
  {
    question: "What percentage of donations goes to the cause?",
    answer: "No funds are collected. All campaign amounts are fictional."
  },
  {
    question: "How can I withdraw the funds?",
    answer: "No funds are transferred, so there is nothing to withdraw."
  },
  {
    question: "Can I create multiple fundraising campaigns?",
    answer: "The demo includes preset fictional campaigns, not actual fundraising accounts."
  },
  {
    question: "How do I share my campaign?",
    answer: "You may copy the portfolio demo link, but do not solicit donations using it."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <motion.div
      className="max-w-3xl mx-auto p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900" style={{scrollbarWidth: "none"}}>Frequently Asked Questions</h1>
        <p className="mt-2 text-gray-600">Find answers to common questions about the independent fictional fundraising demo</p>
      </header>

      <div className="space-y-4" style={{scrollbarWidth: "none"}}>
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <button
              className="w-full px-6 py-4 text-left flex justify-between items-center bg-white hover:bg-gray-50"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  className="px-6 py-4 bg-gray-50"
                  style={{scrollbarWidth: "none"}}
                >
                  <p className="text-gray-600" >{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQ;