import { useMemo, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
//import About from './components/About';
import Alert from './components/Alert';

function App() {
  const [theme, setTheme] = useState('light');
  const [alert, setAlert] = useState(null);
  const [activePalette, setActivePalette] = useState('light');

  const paletteOptions = useMemo(
    () => [
      {
        id: 'light',
        label: 'Light',
        color: '#ffffff',
        mode: 'light',
        message: 'Light mode enabled',
      },
      {
        id: 'dark',
        label: 'Dark',
        color: '#212529',
        mode: 'dark',
        message: 'Dark mode enabled',
      },
      {
        id: 'blue',
        label: 'Blue',
        color: '#0d6efd',
        mode: 'dark',
        message: 'Blue theme enabled',
      },
      {
        id: 'green',
        label: 'Green',
        color: '#198754',
        mode: 'dark',
        message: 'Green theme enabled',
      },
      {
        id: 'yellow',
        label: 'Yellow',
        color: '#ffc107',
        mode: 'light',
        message: 'Yellow theme enabled',
      },
    ],
    []
  );

  const showAlert = (message, type = 'primary') => {
    setAlert({
      msg: message,
      type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const applyPalette = (paletteId) => {
    const selectedPalette = paletteOptions.find(
      (palette) => palette.id === paletteId
    );
    if (!selectedPalette) {
      return;
    }
    setTheme(selectedPalette.mode);
    setActivePalette(paletteId);
    document.body.style.backgroundColor = selectedPalette.color;
    showAlert(selectedPalette.message, 'success');
  };

  return (
    <Router>
      <Navbar
        title="TextTutels"
        aboutUs="About Us"
        mode={theme}
        paletteOptions={paletteOptions}
        activePalette={activePalette}
        onPaletteChange={applyPalette}
      />
      <Alert alert={alert} />
      <Routes>
        <Route
          path="/"
          element={<TextForm heading="Main Heading" mode={theme} showAlert={showAlert} />}
        />
        {/* <Route path="/about" element={<About mode={theme} />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
