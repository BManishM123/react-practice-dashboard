import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';

import Home from './pages/Home';
import Counter from './pages/projects/Counter';
import Todo from './pages/projects/Todo';
import Users from './pages/projects/Users';
import Weather from './pages/projects/Weather';
import Products from './pages/projects/Products';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route
            path="projects/counter"
            element={<Counter />}
          />

          <Route
            path="projects/todo"
            element={<Todo />}
          />

          <Route
            path="projects/users"
            element={<Users />}
          />

          <Route
            path="projects/weather"
            element={<Weather />}
          />

          <Route
            path="projects/products"
            element={<Products />}
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;