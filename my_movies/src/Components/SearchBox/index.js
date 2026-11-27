import React from 'react';
import './style.css';

const SearchBarCardComponents = ({ searchValue, setSearchValue, typeValue, setTypeValue, filterData }) => {
    const changeSearchHandle = (e) => {
        setSearchValue(e.target.value);
    };
    
    const changeValueHandler = (e) => {
        setTypeValue(e.target.value);
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        filterData();
    };

    return (
        <div className='searchBox'>
            <div className="container">
                <h6>Search Movie or TV show</h6>
                <div className='checkBoxSec'>
                    <label htmlFor="tvFind">
                        <input type="radio" value="tv" onChange={changeValueHandler} checked={typeValue === 'tv'} name="findSeriesType" id="tvFind" />
                        <span>Tv</span>
                    </label>
                    <label htmlFor="seriesFind">
                        <input type="radio" value="movie" onChange={changeValueHandler} checked={typeValue === 'movie'} name="findSeriesType" id="seriesFind" />
                        <span>Movies</span>
                    </label>
                </div>
                <form onSubmit={handleSubmit}>
                    <input type="search" onChange={changeSearchHandle} placeholder="Search here" />
                    <input type="submit" value="SEARCH" />
                </form>
            </div>
        </div>
    );
};

export default SearchBarCardComponents;
