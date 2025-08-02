
import CoinCard from "../components/CoinCard"
import LimitSelector from "../components/LimitSelector"
import FilterInput from "../components/FilterInput"
const Home = ({
    coins,filter,setFilter,limit,setLimit,loading,error
}) => {
    const filteredCoins = coins.filter((coin) => {
      return (
        coin.name.toLowerCase().includes(filter.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filter.toLowerCase())
      );
    });
  return (
    <div>
      <h1>hello crypto</h1>
      <div className="top-controls">
        <FilterInput filter={filter} onFilterChange={setFilter} />
        <LimitSelector limit={limit} onLimitChange={setLimit} />
      </div>
      {loading && <p>loading...</p>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <main className="grid">
          {filteredCoins.map((coin) => (
            <CoinCard coin={coin} key={coin.id} />
          ))}
        </main>
      )}
    </div>
  );
}

export default Home