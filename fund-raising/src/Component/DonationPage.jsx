import { useNavigate } from 'react-router-dom';
import children from '../Dashboard/assets/children.jpg';

const amounts = [18000,9000,5000,7000,13000,14000];
export default function DonationPage() {
  const navigate = useNavigate();
  return (
    <main className="bg-white shadow-2xl w-11/12 mx-auto p-5 md:p-10">
      <h1 className="text-center text-white text-3xl bg-orange-500 py-3">Explore an example campaign</h1>
      <p className="my-4" role="note">Portfolio simulation only. No money is collected, no charity is represented, and no personal information is required.</p>
      <div className="flex flex-wrap justify-center gap-4">
        {amounts.map(amount => (
          <article key={amount} className="w-full max-w-sm border rounded-lg shadow-md bg-gray-50 p-5">
            <img src={children} alt="Illustrative education campaign" className="w-full h-40 object-cover rounded-lg" />
            <h2 className="font-bold text-gray-900 my-3">Example education campaign</h2>
            <p className="mb-3">Practice a fictional pledge at a preset amount.</p>
            <button onClick={() => navigate('/payment',{state:{amount}})} className="px-4 py-3 font-medium text-white bg-blue-700 rounded-lg">
              Simulate ₹ {amount.toLocaleString('en-IN')}
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
