import { BrowserRouter, Route, Routes } from 'react-router';
import RootLayout from './layouts/RootLayout';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;