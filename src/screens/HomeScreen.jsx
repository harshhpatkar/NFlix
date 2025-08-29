import React, { useEffect, useState } from "react";
import Search from "../components/search.jsx";
import Spinner from "../components/Spinner.jsx";
import MovieCard from "../components/movieCard.jsx";
import ReactPaginate from "react-paginate";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_BASE_URL = "https://www.omdbapi.com/";

export const HomeScreen = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [animationKey, setAnimationKey] = useState(0);

  const fetchMovie = async (page = 1) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const query = searchTerm.trim() === "" ? "action" : searchTerm.trim();
      const endpoint = `${API_BASE_URL}?s=${query}&page=${page}&apikey=${API_KEY}`;
      const response = await fetch(endpoint);

      if (!response.ok) throw new Error("Failed to fetch movies");

      const data = await response.json();

      if (data.Response === "False") {
        setErrorMessage(data.Error || "Failed to fetch movies");
        setMovieList([]);
        setTotalResults(0);
        return;
      }

      setMovieList(data.Search || []);
      setTotalResults(parseInt(data.totalResults, 10) || 0);
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPage(1);
      fetchMovie(1);
      setAnimationKey((prev) => prev + 1);
    }, 2000);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchMovie(currentPage);
    setAnimationKey((prev) => prev + 1);
  }, [currentPage]);

  const handlePageClick = (event) => {
    const selectedPage = event.selected + 1;
    if (selectedPage !== currentPage) {
      setCurrentPage(selectedPage);
    }
  };

  return (
    <main>
      <div className="pattern">
        <div className="wrapper">
          <header>
            <h1>
              <img src="./hero.png" alt="Hero Banner" />
              Find <span className="text-gradient">Movies</span>You'll Enjoy
              Without The Hassle
            </h1>
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </header>

          <section className="all-movies">
            <h2 className="mt-[40px]">All Movies</h2>

            {isLoading ? (
              <div className="flex items-center justify-center p-10">
                <Spinner />
              </div>
            ) : errorMessage ? (
              <p className="text-red-500">{errorMessage}</p>
            ) : (
              <div
                key={animationKey}
                className="transition-all duration-500 ease-in-out animate-fade"
              >
                <ul>
                  {movieList.map((movie, index) => (
                    <MovieCard key={index} movie={movie} />
                  ))}
                </ul>
              </div>
            )}

            {totalResults > 10 && (
              <ReactPaginate
                previousLabel="←"
                nextLabel="→"
                breakLabel="..."
                pageCount={Math.ceil(totalResults / 10)}
                marginPagesDisplayed={1}
                pageRangeDisplayed={2}
                onPageChange={handlePageClick}
                containerClassName="pagination"
                pageClassName="page-item"
                previousClassName="page-item"
                nextClassName="page-item"
                breakClassName="page-item"
                activeClassName="active"
                disabledClassName="disabled"
              />
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default HomeScreen;
