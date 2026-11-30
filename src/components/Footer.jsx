import { useState, useEffect } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState({ platform: '', userAgent: '' });

  useEffect(() => {
    const platform = navigator.platform;
    const userAgent = navigator.userAgent;

    localStorage.setItem('platform', platform);
    localStorage.setItem('userAgent', userAgent);

    setSysInfo({ platform, userAgent });
  }, []);

  return (
    <footer className="bg-slate-950/50 border-t border-slate-800 p-6 text-center text-slate-400 text-sm space-y-2">
      <p>Контакти: <span className="text-violet-400">dmytro.danylovych.kb.2025@lpnu.ua</span></p>
      <div className="text-xs text-slate-500 border-t border-slate-800/80 pt-2 mt-2">
        <p>Система: {sysInfo.platform}</p>
        <p className="truncate max-w-md mx-auto">Браузер: {sysInfo.userAgent}</p>
      </div>
    </footer>
  );
}

export default Footer;