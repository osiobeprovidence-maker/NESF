import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Players from './pages/Players';
import PlayerProfile from './pages/Players/Profile';
import Clubs from './pages/Clubs';
import ClubProfile from './pages/Clubs/Profile';
import Competitions from './pages/Competitions';
import CompetitionProfile from './pages/Competitions/Profile';
import Rankings from './pages/Rankings';
import States from './pages/States';
import StateProfile from './pages/States/Profile';
import News from './pages/News';
import NewsArticle from './pages/News/Article';
import MatchDetail from './pages/Matches/MatchDetail';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import AdminDashboard from './pages/Admin/Dashboard';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="players" element={<Players />} />
        <Route path="players/:id" element={<PlayerProfile />} />
        <Route path="clubs" element={<Clubs />} />
        <Route path="clubs/:slug" element={<ClubProfile />} />
        <Route path="competitions" element={<Competitions />} />
        <Route path="competitions/:slug" element={<CompetitionProfile />} />
        <Route path="rankings" element={<Rankings />} />
        <Route path="states" element={<States />} />
        <Route path="states/:slug" element={<StateProfile />} />
        <Route path="news" element={<News />} />
        <Route path="news/:slug" element={<NewsArticle />} />
        <Route path="matches/:id" element={<MatchDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<div className="p-20 text-center text-xl text-slate-500">Page not found</div>} />
      </Route>
    </Routes>
  );
}
