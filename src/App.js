import './App.css';
import Navbar from "./components/Navbar.js"
import Categories from "./components/Categories.js";
import Hero from './components/Hero.js';
import Courses from './components/Courses.js';
import Topics from './components/Topics.js';
import CoursesPopular from './components/Courses Popular.js';
import Footer from './components/Footer.js';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <main>
        <Categories/>
        <Hero/>
        <Courses/>
        <Topics/>
        <CoursesPopular/>
      </main>
      <footer>
        <Footer/>
      </footer>
    </div>
  );
}

export default App;
