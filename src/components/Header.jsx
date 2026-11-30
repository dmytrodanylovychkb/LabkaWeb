function Header({ theme, toggleTheme }) {
  return (
    <header className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-8 text-center shadow-md relative">
      {/* Кнопка ручного перемикання теми */}
      <button
        onClick={toggleTheme}
        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm transition"
      >
        {theme === 'light' ? '🌙 Нічна тема' : '☀️ Денна тема'}
      </button>

      <h1 className="text-4xl font-extrabold tracking-wide mb-2">Дмитро Данилович</h1>
      <p className="text-lg text-violet-200 font-medium bg-white/10 inline-block px-4 py-1 rounded-full backdrop-blur-sm">
        Веброзробник / Кібербезпека
      </p>
    </header>
  );
}

export default Header;