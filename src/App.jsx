import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ImpactHub from './pages/ImpactHub';
import EventsFeed from './pages/EventsFeed';
import WorldMap from './pages/WorldMap';
import About from './pages/About';

function App() {
  return (
    <div className="app-layout">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/impact" element={<ImpactHub />} />
        <Route path="/feed" element={<EventsFeed />} />
        <Route path="/map" element={<WorldMap />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
