import { BrowserRouter, Route, Routes } from 'react-router';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';
import Spots from './pages/Spots';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/spots" element={<Spots />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;