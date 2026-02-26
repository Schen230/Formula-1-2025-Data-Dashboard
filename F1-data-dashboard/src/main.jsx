import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from './components/Layout';
import ItemList from './components/ItemList';
import TeamDetail from './routes/TeamDetail';
import EventDetail from './routes/EventDetail';
import NotFound from './routes/NotFound.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />} >
        <Route index={true} path="/" element={<App />} />
        <Route path="/detail/teamname/:teamName" element={<TeamDetail />} />
        <Route path="/detail/event/:eventName" element={<EventDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
