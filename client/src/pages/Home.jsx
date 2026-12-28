import Banner from "../components/Banner";
import TrendingRow from "../components/TrendingRow";
import MovieList from "../components/List";
const Home = () => {
  return (
    <>
      <Banner />
      <div className="px-8">
        <TrendingRow />
        <MovieList />
      </div>
    </>
  );
};

export default Home;
