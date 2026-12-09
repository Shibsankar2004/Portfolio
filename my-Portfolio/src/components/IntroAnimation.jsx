
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const greetings = [
  "Hello",
  "नमस्ते",
  "Hola",
  "Bonjour",
  "Ciao",
  "Olá",
  "Здравствуйте",
  "Merhaba",
  "Γειά",
  "Hej",
  "Hallo",
  "Salam",
];

export default function IntroAnimation({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timeout;

    if (index < greetings.length - 1) {
      timeout = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 180);
    } else {
      timeout = setTimeout(() => {
        setVisible(false);
      }, 300);
    }

    return () => clearTimeout(timeout);
  }, [index]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black text-white
            overflow-hidden
          "
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 1.05,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
        >

          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              className="
                text-5xl md:text-7xl lg:text-8xl font-bold tracking-wide
              "
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{opacity: 1,y: 0, }}
              exit={{opacity: 0,y: -20,}}
              transition={{ duration: 0.12, }}
            >
              {greetings[index]}
            </motion.h1>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
