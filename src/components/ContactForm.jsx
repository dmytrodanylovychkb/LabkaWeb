import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md p-6 rounded-2xl shadow-2xl relative text-slate-100">
        {/* Кнопка закриття модального вікна */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold"
        >
          &times;
        </button>

        <h2 className="text-xl font-bold text-violet-400 mb-4">Зворотний зв'язок</h2>

        {/* Форма із запитом на Formspree */}
        <form action="https://formspree.io/f/ВАШ_ЕНДПОЙНТ" method="POST" className="space-y-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Ім'я</label>
            <input type="text" name="name" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-violet-500" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Email</label>
            <input type="email" name="email" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-violet-500" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Номер телефону</label>
            <input type="tel" name="phone" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-violet-500" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Повідомлення</label>
            <textarea name="message" rows="3" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-violet-500"></textarea>
          </div>
          <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 rounded-lg transition duration-200">
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;