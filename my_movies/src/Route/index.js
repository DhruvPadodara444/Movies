import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomeContainer from "../Container/Home";
// import AboutContainer from "../Container/About";
import MoviesContainer from "../Container/Movies";
import TVSeriesContainer from "../Container/TVSeries";
import SearchContainer from "../Container/Search";
// import ContactContainer from "../Container/Contact";
import DetailsContainer from "../Container/Details";
import Login from "../Components/Login/Login";
import HeaderComponents from "../Components/Header";
import { useSelector } from "react-redux";

const RouterComponent = () => {
    const user = useSelector(store => store.app.user); 
    return (
        <BrowserRouter>
            {user && <HeaderComponents />} 
            <Routes>
                <Route path="/" element={user ? <HomeContainer /> : <Login />} />
                <Route path="/movies" element={user ? <MoviesContainer /> : <Navigate to="/" />} />
                <Route path="/series" element={user ? <TVSeriesContainer /> : <Navigate to="/" />} />
                <Route path="/search" element={user ? <SearchContainer /> : <Navigate to="/" />} />
                <Route path="/Details/:movieid/:mediatype" element={user ? <DetailsContainer /> : <Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default RouterComponent;
