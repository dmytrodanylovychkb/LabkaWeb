function Experience({ theme }) {
  return (
    <section className={`border p-6 rounded-2xl shadow-inner transition-colors duration-300 ${
      theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/60 border-slate-700/50'
    }`}>
      <h2 style={{ color: theme === 'light' ? '#0f172a' : '#c084fc' }} className="text-xl font-bold mb-2 flex items-center gap-2">
        💼 Досвід роботочки
      </h2>
      <p className={`font-medium ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
        Студентик спеціальності СайберСек'юріті
      </p>
      <p className={`text-sm mt-1 ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
        Навчання, розробка проєктів та лабораторних робіт.
      </p>
    </section>
  );
}

export default Experience;