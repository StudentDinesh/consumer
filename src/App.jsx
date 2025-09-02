import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Consumer from './pages/Consumer';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/consumer" element={<Consumer />} />
      </Routes>
    </Router>
  );
};

export default App;
