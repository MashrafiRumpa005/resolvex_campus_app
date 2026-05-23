import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import ComplaintPage from './pages/ComplaintPage';
import IssueFeed from './pages/IssueFeed';
import Noticeboard from './pages/Noticeboard';
import Resolve from './pages/Resolve';
import Overview from './pages/Overview';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import Login from './pages/Login';
import LoginProxy from './pages/LoginProxy';
import Signup from './pages/Signup';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/about" element={<About />} />
        <Route path="/complaint" element={<ComplaintPage />} />
        <Route path="/issues" element={<IssueFeed />} />
        <Route path="/noticeboard" element={<Noticeboard />} />
        <Route path="/resolve" element={<Resolve />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-proxy" element={<LoginProxy />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<div className="page-panel"><h2>404</h2><p>Page not found.</p></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;