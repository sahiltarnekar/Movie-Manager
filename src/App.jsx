import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieForm from "./pages/MovieForm";
import MovieList from "./pages/MovieList";
import Navbar from "./Component/Navbar";
import SingleMovie from "./pages/SingleMovie";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<MovieForm />} />
        <Route path="/movies" element={<MovieList />} />
        <Route path="/update/:id" element={<MovieForm />} />
         <Route path="/movie/:id" element={<SingleMovie />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
