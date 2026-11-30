import { useState, useEffect } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const currentHour = new Date().getHours();

    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 py-10 px-4 flex justify-center items-center ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      <div className={`w-full max-w-2xl border shadow-2xl rounded-3xl overflow-hidden transition-colors duration-300 ${
        theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
      }`}>
        <Header theme={theme} toggleTheme={toggleTheme} />
        <main className="p-8 space-y-6">
          <Experience theme={theme} />
          <Education theme={theme} />
          <Reviews theme={theme} />
        </main>
        <Footer theme={theme} />
        <ContactForm />
      </div>
    </div>
  );
}

export default App;


