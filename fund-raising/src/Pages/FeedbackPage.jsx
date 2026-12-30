import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Star } from 'lucide-react';

const options = ['Navigation', 'Campaign preview', 'Pledge simulation', 'Help pages'];

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [selected, setSelected] = useState([]);
  const [preview, setPreview] = useState(null);

  function toggle(item) {
    setSelected(current => current.includes(item)
      ? current.filter(value => value !== item) : [...current, item]);
    setPreview(null);
  }

  function showPreview(event) {
    event.preventDefault();
    if (rating >= 1 && rating <= 5) setPreview({rating, selected: [...selected]});
  }

  return (
    <motion.main className="max-w-3xl mx-auto p-6" initial={{opacity: 0}} animate={{opacity: 1}}>
      <header className="mb-6">
        <div className="flex items-center"><MessageSquare className="w-8 h-8 text-orange-500 mr-3" aria-hidden="true" /><h1 className="text-3xl font-bold text-gray-900">Feedback preview</h1></div>
        <p className="mt-2 text-gray-600">Try a fictional feedback form. No personal details, messages or ratings are sent or stored.</p>
      </header>
      <form className="space-y-6 bg-white rounded-xl shadow-sm p-6" onSubmit={showPreview}>
        <fieldset>
          <legend className="font-medium mb-2">Rate the demo</legend>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(star => <button key={star} type="button" aria-label={star + ' stars'} aria-pressed={rating === star} onClick={() => {setRating(star); setPreview(null);}} className="rounded p-1 focus-visible:outline focus-visible:outline-2">
              <Star aria-hidden="true" className={`w-8 h-8 ${star <= rating ? 'text-yellow-500 fill-current' : 'text-gray-400'}`} />
            </button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-medium mb-2">Areas to improve (optional)</legend>
          <div className="space-y-2">{options.map(item => <label key={item} className="flex items-center gap-2"><input type="checkbox" checked={selected.includes(item)} onChange={() => toggle(item)} />{item}</label>)}</div>
        </fieldset>
        <button type="submit" disabled={!rating} className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg disabled:opacity-50">Preview feedback</button>
        {preview && <div role="status" className="bg-gray-100 rounded p-4"><p>Example rating: {preview.rating}/5</p><p>Areas: {preview.selected.join(', ') || 'None selected'}</p><p>Preview only. Nothing was sent or saved.</p></div>}
      </form>
    </motion.main>
  );
}
