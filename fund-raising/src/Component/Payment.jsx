import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
const amounts = [18000,9000,5000,7000,13000,14000];

export default function Payment() {
  const {state} = useLocation();
  const amount = state?.amount;
  const [pending,setPending] = useState(false);
  const [result,setResult] = useState(null);
  const [error,setError] = useState('');
  async function simulate() {
    setPending(true); setError('');
    try {
      const base = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
      const response = await fetch(base + '/api/demo-pledges',{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount}),
      });
      const data = await response.json();
      if (!response.ok || data.demoOnly !== true || data.status !== 'simulated' || data.currency !== 'INR' || data.amount !== amount)
        throw new Error('Invalid simulation response');
      setResult(data);
    } catch {
      setError('Simulation unavailable. Check the demo API and try again. No payment was made.');
    } finally {setPending(false);}
  }
  return <main className="max-w-xl mx-auto p-6">
    <h1 className="text-3xl font-bold">Review fictional pledge</h1>
    <p className="my-4">No money is collected. No real payment or donation is processed or stored.</p>
    {!amounts.includes(amount) ? <p role="alert">Choose a preset amount on the campaign page.</p> :
      <>
        <p className="text-xl">Example amount: ₹ {amount.toLocaleString('en-IN')}</p>
        <button disabled={pending || !!result} onClick={simulate} className="my-4 px-4 py-3 bg-orange-500 rounded disabled:opacity-50">
          {pending ? 'Simulating…' : result ? 'Simulation complete' : 'Confirm simulation'}
        </button>
        {error && <p role="alert">{error}</p>}
        {result && <p role="status">Fictional pledge simulated for ₹ {result.amount.toLocaleString('en-IN')}. No payment made.</p>}
      </>}
    <p className="mt-3"><Link to="/donation" className="underline">Back to example campaigns</Link></p>
  </main>;
}
