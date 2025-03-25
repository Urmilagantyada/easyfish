import "./faqs.css";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa"; // ✅ Import icons for better UX

const faqData = [
  { question: "What is Easy-Fish?", answer: "Easy-Fish is an online seafood store that delivers fresh fish and seafood to your doorstep." },
  { question: "How do I place an order?", answer: "Simply browse our collection, add your favorite seafood to the cart, and proceed to checkout." },
  { question: "Do you offer home delivery?", answer: "Yes, we offer fast and hassle-free home delivery to ensure you get the freshest seafood." },
  { question: "Is the seafood fresh?", answer: "Absolutely! We source our seafood daily to maintain the highest quality and freshness." },
  { question: "What payment methods do you accept?", answer: "We accept online payments via UPI, credit/debit cards, and net banking." },
  { question: "Can I cancel or modify my order?", answer: "Yes, you can cancel or modify your order within 30 minutes of placing it." },
  { question: "Do you offer bulk orders?", answer: "Yes, we provide bulk ordering options for restaurants, hotels, and events." },
  { question: "How do I track my order?", answer: "Once your order is shipped, you will receive a tracking link via SMS and email." },
  { question: "What if I receive a damaged product?", answer: "If you receive a damaged or incorrect product, contact our support team for a quick resolution." },
  { question: "How can I contact customer support?", answer: "You can reach us via email at support@easyfish.com or call our helpline at 1800-XXX-XXXX." }
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faqs-container">
      <div className="faqs-box">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div className="faq-item" key={index} onClick={() => toggleQuestion(index)}>
              <div className="faq-question">
                <h3>{faq.question}</h3>
                {activeIndex === index ? <FaChevronUp className="faq-icon" /> : <FaChevronDown className="faq-icon" />}
              </div>
              <div className={`faq-answer ${activeIndex === index ? "show" : ""}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
