import React, { useState, useEffect } from "react";
import "../styles.css";
import SignupPage from "./SignupPage";
import LoginPage from "./LoginPage";
import Gallery from "./Gallery";
import { sculptureList } from "../data/data";
import logo from "../logo.png";
import { seriesList } from "../data/seriesData";
import SeriesGallery from "./SeriesGallery";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SeriesPage from "./SeriesPage";
import MoviesPage from "./MoviesPage";
import MovieInfo from "./MovieInfo"; 
import VideoPlayer from "./VideoPlayer";
import SeriesInfo from "./SeriesInfo";
import UserPage from "./UserPage";

function Profile() {
  return <img src={logo} alt="logo" className="logo-bright" />;
}

function HeaderNav({ isAuthenticated, userName, onLogout }) {
  return (
    <div className="header-nav">
      <Link to="/">Home</Link>
      <Link to="/movies">Movies</Link>
      <Link to="/series">Series</Link>
      {!isAuthenticated ? (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      ) : (
        <>
          <span className="welcome-msg">Welcome, {userName}!</span>
          <Link to="/user" className="user-nav-link">User</Link>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </>
      )}
    </div>
  );
}

function List() {
  const movies = [
    "Superman: Action",
    "Talk to me: Horror",
    "Jurassic Park: Adventure",
  ];

  return (
    <ul>
      {movies.map((movie, index) => (
        <li key={index}>{movie}</li>
      ))}
    </ul>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUserName = localStorage.getItem("userName");
    console.log("Loaded token from localStorage:", token);
    if (token && savedUserName) {
      setIsAuthenticated(true);
      setUserName(savedUserName);
    }
  }, []);

  const handleAuthSuccess = (name, token) => {
    console.log("Auth success, saving token:", token);
    setIsAuthenticated(true);
    setUserName(name);
    localStorage.setItem("token", token);
    localStorage.setItem("userName", name);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserName("");
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
  };

  function handleToggle(index) {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  }

  async function addFavorite(videoId) {
    const token = localStorage.getItem("token");
    console.log("Token in addFavorite:", token);
    if (!token) {
      alert("Please login first");
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/user/favourite/${videoId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      alert("Failed to add favorite");
    }
  }

  async function addWishlist(videoId) {
    const token = localStorage.getItem("token");
    console.log("Token in addWishlist:", token);
    if (!token) {
      alert("Please login first");
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/user/wishlist/${videoId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      alert("Failed to add to wishlist");
    }
  }

  return (
    <Router>
      <div className="App">
        <header className="cont">
          <div className="l1">
            <Profile />
            <h1>Flixstudio</h1>
          </div>
          <HeaderNav
            isAuthenticated={isAuthenticated}
            userName={userName}
            onLogout={handleLogout}
          />
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <section>
                  <h2 className="movie-headline">Recent movies</h2>
                </section>
                <section className="Genre gallery-flex-container">
                  {sculptureList.slice(0, 3).map((sculpture, idx) => (
                    <Gallery
                      key={idx}
                      sculpture={sculpture}
                      isActive={activeIndex === idx}
                      onToggle={() => handleToggle(idx)}
                    />
                  ))}
                </section>
                <section>
                  <h2 className="movie-headline">ALL TIME FAVOURITE SERIES</h2>
                </section>
                <section className="Genre gallery-flex-container">
                  {seriesList.slice(0, 3).map((series, idx) => (
                    <SeriesGallery
                      key={idx}
                      series={series}
                      isActive={activeIndex === `series-${idx}`}
                      onToggle={() =>
                        setActiveIndex(
                          activeIndex === `series-${idx}` ? null : `series-${idx}`
                        )
                      }
                    />
                  ))}
                </section>
                <section className="movies-section">
                </section>
              </>
            }
          />
          <Route path="/login" element={<LoginPage onSuccess={handleAuthSuccess} isAuthenticated={isAuthenticated} />} />
          <Route path="/signup" element={<SignupPage isAuthenticated={isAuthenticated} />} />
          <Route path="/user" element={<UserPage token={localStorage.getItem("token")} />} />
          <Route path="/movies" element={<MoviesPage isAuthenticated={isAuthenticated} addFavorite={addFavorite} addWishlist={addWishlist} />} />
          <Route path="/series" element={<SeriesPage isAuthenticated={isAuthenticated} addFavorite={addFavorite} addWishlist={addWishlist} />} />
          <Route path="/movies/:id" element={<MovieInfo />} />
          <Route path="/movies/:id/watch" element={<VideoPlayer />} />
          <Route path="/series/:id" element={<SeriesInfo />} />
          <Route path="/series/:id/watch" element={<VideoPlayer type="series" />} />
          <Route path="/watch/:type/:id" element={<VideoPlayer />} />
        </Routes>
      </div>
    </Router>
  );
}
