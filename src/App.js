import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css'; 
import NavBar from './components/NavBar'; 
import About from './components/About'; 
import HomePage from './components/HomePage';
import IWantMyVmagPage from './components/IWantMyVMagPage';
import AJourneyOutWestPage from './components/AJourneyOutWestPage';
import NightlifeArchetypesPage from './components/NightlifeArchetypes'
import ASeasonatUVA from './components/ASeasonatUVAPage';
import BottomBar from './components/BottomBar';
import ISeeYouPage from './components/ISeeYouPage';
import Breathe from './components/Breathe';
import PeaceOfMindPage from './components/PeaceOfMindPage';
import NatureHarmonyPage from './components/NatureHarmonyPage';
import JetsweatPage from './components/Jetsweat';
import TheMothPage from './components/TheMothPage';
import VMagWater from './components/VMagWater';
import HotelFiction from './components/HotelFiction';
import PleaseHoldPage from './components/PleaseHoldPage';
import ToWhomILetGo from './components/ToWhomILetGo'; // Assuming you have this component
import OffTheDeckPage from './components/OffTheDeckPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('site-theme') === 'dark' ? 'dark' : 'light'
  ));

  useEffect(() => {
    document.title = "KENNETH NGUYEN";
  }, []);

  useEffect(() => {
    window.localStorage.setItem('site-theme', theme);
  }, [theme]);

  return (
    <Router>
      <div className="app-shell" data-theme={theme}>
        <ScrollToTop />
        <NavBar /> 
        <Routes> 
          <Route exact path="/" element={<HomePage />} /> 
          <Route path="/about" element={<About />} /> 
          <Route path="/narrative" element={<Navigate to="/#films" replace />} />
          <Route path="/commercial" element={<Navigate to="/#commercial" replace />} />
          <Route path="/i-want-my-vmag" element={<IWantMyVmagPage />} /> 
          <Route path="/a-journey-out-west" element={<AJourneyOutWestPage />} /> 
          <Route path="/nightlife-archetypes" element={<NightlifeArchetypesPage />} /> 
          <Route path="/a-season-at-uva" element={<ASeasonatUVA />} />
          <Route path='/i-see-you' element={<ISeeYouPage/>} />
          <Route path='/breathe' element={<Breathe/>} />
          <Route path='/peace-of-mind' element={<PeaceOfMindPage/>} />
          <Route path='/nature-harmony' element={<NatureHarmonyPage/>} />
          <Route path='/jetsweat' element={<JetsweatPage/>}/>
          <Route path='/themoth' element={<TheMothPage/>}/>
          <Route path='/fish-out-of-water' element={<VMagWater/>}/>
          <Route path='/hotel-fiction' element={<HotelFiction/>}/>
          <Route path='/please-hold' element={<PleaseHoldPage/>}/>
          <Route path='/to-whom-i-let-go' element={<ToWhomILetGo/>}/>
          <Route path='/off-the-deck' element={<OffTheDeckPage/>}/>
          
        </Routes>
        <BottomBar
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => (
            currentTheme === 'light' ? 'dark' : 'light'
          ))}
        />
      </div>
    </Router>
  );
}

export default App;
