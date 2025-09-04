import { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const sections = [
    { id: 1, title: "Раздел 1", content: "Контент для раздела 1" },
    { id: 2, title: "Раздел 2", content: "Контент для раздела 2" },
    { id: 3, title: "Раздел 3", content: "Контент для раздела 3" },
  ];

  const qa = [
    { question: "Как работает сайт?", answer: "При клике пластинка вращается, а контент меняется." },
    { question: "Можно ли добавить свои разделы?", answer: "Да, просто расширь массив sections." },
    { question: "Что за Q&A секция?", answer: "Это ответы на часто задаваемые вопросы." }
  ];

  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [openQA, setOpenQA] = useState(null);

  const handleClick = (index) => {
    setActive(index);
    // вращение вправо/влево в зависимости от индекса
    const direction = index > active ? 90 : -90;
    setRotation(rotation + direction);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 gap-8">
      {/* Пластинка */}
      <motion.div
        className="w-40 h-40 rounded-full bg-gradient-to-br from-black to-gray-700 border-8 border-gray-300 shadow-xl flex items-center justify-center text-white font-bold"
        animate={{ rotate: rotation }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        LP
      </motion.div>

      {/* Разделы */}
      <div className="flex gap-4">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => handleClick(index)}
            className={`px-4 py-2 rounded-xl shadow-md transition font-medium ${
              active === index ? "bg-blue-600 text-white" : "bg-white text-gray-700"
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Контент */}
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-lg p-6 w-80 text-center"
      >
        {sections[active].content}
      </motion.div>

      {/* Q&A */}
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Вопрос-ответ</h2>
        <div className="flex flex-col gap-3">
          {qa.map((item, index) => (
            <div key={index}>
              <button
                className="w-full text-left font-medium text-gray-700 hover:text-blue-600"
                onClick={() => setOpenQA(openQA === index ? null : index)}
              >
                {item.question}
              </button>
              {openQA === index && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-1 text-gray-600"
                >
                  {item.answer}
                </motion.p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
