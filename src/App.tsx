/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './components/UI';
import { RegistrationForm, RegistrationData } from './components/RegistrationForm';
import { RegistrationSummary } from './components/RegistrationSummary';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem('theme');

    if (storedTheme === 'dark') return true;
    if (storedTheme === 'light') return false;

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [submittedData, setSubmittedData] = useState<RegistrationData | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const handleFormSubmit = (data: RegistrationData) => setSubmittedData(data);
  const handleReset = () => setSubmittedData(null);
  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center p-6 transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="max-w-4xl w-full"
      >
        <Card className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            {submittedData === null ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-end mb-10">
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-700 dark:text-slate-200">
                    Apply as a Employee
                  </h1>
                </div>
                <RegistrationForm onSubmit={handleFormSubmit} />
              </motion.div>
            ) : (
              <motion.div
                key="summary"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <RegistrationSummary data={submittedData} onReset={handleReset} />
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      <button
        onClick={toggleDarkMode}
        className="fixed bottom-4 left-4 p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg text-slate-600 dark:text-slate-400 hover:text-primary transition-colors z-50"
        aria-label="Toggle dark mode"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isDarkMode ? 'dark' : 'light'}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </motion.div>
        </AnimatePresence>
      </button>
    </div>
  );
}
