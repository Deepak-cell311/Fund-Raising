import './App.css'
import 'react-toastify/dist/ReactToastify.css';
import DonationPage from './Component/DonationPage'
import Dashboard from './Dashboard/Dashboard'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Payment from './Component/Payment';
import StartHerePage from './Pages/StartHerePage';
import FAQ from './Pages/FaqPage';
import Feedback from './Pages/FeedbackPage';
import LearningModules from './Pages/LearningModulePage';
import Rewards from './Pages/RewardsPage';

function App() {

  return (
    <>
      <Router>
      <p role="note" className="bg-yellow-100 text-gray-900 p-3 text-center font-semibold">Independent portfolio demo | Fictional campaign and transactions | No payment, affiliation or fundraising service</p>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/donation" element={<DonationPage />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/start-here" element={<StartHerePage />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/learning-modules" element={<LearningModules />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="*" element={<main className="p-6 max-w-xl mx-auto"><h1 className="text-2xl font-bold">Page not found</h1><p className="my-4">This demo does not have that page.</p><Link to="/" className="underline">Return to dashboard</Link></main>} />
      </Routes>
      <footer className="p-4 text-center"><Link to="/" className="underline">Demo dashboard</Link></footer>
    </Router>
    </>
  )
}

export default App
