import { useState, useEffect } from 'react';

function Reviews({ theme }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/10/comments')
      .then(response => response.json())
      .then(data => {
        setComments(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Помилка завантаження відгуків:', error);
        setLoading(false);
      });
  }, []);

  return (
    <section className={`border p-6 rounded-2xl shadow-inner transition-colors duration-300 ${
      theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-800/60 border-slate-700/50'
    }`}>
      <h2 style={{ color: theme === 'light' ? '#0f172a' : '#c084fc' }} className="text-xl font-bold mb-4 flex items-center gap-2">
        💬 Відгуки роботодавців
      </h2>

      {loading ? (
        <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Завантаження відгуків...</p>
      ) : (
        <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
          {comments.map(comment => (
            <div key={comment.id} className={`border p-4 rounded-xl transition-colors duration-300 ${
              theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/80 border-slate-700/40'
            }`}>
              <h3 className={`text-sm font-semibold truncate ${theme === 'light' ? 'text-violet-600' : 'text-violet-300'}`}>{comment.name}</h3>
              <p className={`text-xs mb-2 ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>{comment.email}</p>
              <p className={`text-sm ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;