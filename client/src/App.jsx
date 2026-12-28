import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import DramaList from "./pages/Drama";
import MovieList from "./pages/Movie";
import ShowList from "./pages/Show";
import Favorite from "./pages/Favorite";
import SearchPage from "./pages/SearchPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/show" element={<ShowList />} />
        <Route path="/drama" element={<DramaList />} />
        <Route path="/movie" element={<MovieList />} />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/search" element={<SearchPage />} />
      </Route>
    </Routes>
  );
}

export default App;
