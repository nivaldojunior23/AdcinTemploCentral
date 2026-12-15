"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StudyCard from "./StudyCard";

export default function Studies() {
  const [showToast, setShowToast] = useState(false);

  const handleRedirect = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <section id="estudos" className="study section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Estudos e Sermões
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Aprofunde-se na Palavra com materiais, esboços e slides dos nossos
          estudos e sermões.
        </motion.p>

        <div className="study-grid">
          <StudyCard
            title="Identidade"
            desc="Material completo com slides e anotações do sermão."
            link="https://drive.google.com/drive/folders/1z8BIYng0VzO4jLmLzbyUd1mekA1RVHkc?usp=drive_link"
            image="/estudo-identidade.jpg"
            imageAlt="Sermão da série Identidade Cristã na ADCIN Templo Central"
            onAccess={handleRedirect}
          />
        </div>
      </div>

      {/* Toast Notification Container */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            className="custom-toast show"
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            Redirecionando para o material...
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
