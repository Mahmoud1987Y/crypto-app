import { useState,useEffect } from "react"
import { Routes,Route } from "react-router";
import Home from "./pages/home";
import AboutPage from "./pages/aboutPage";
import Header from "./components/Header";
import CoinDetail from "./pages/coin-detail";
const API_URL = import.meta.env.VITE_API_URL;

  
const App = () => {

  const[coins,setCoins] = useState([])
  const[loading,setLoading] = useState(false)
  const[error,setError] = useState(null)
  const[limit,setLimit] = useState(10)
  const[filter,setFilter] = useState("")

  useEffect(()=>{

    const getData = async()=>{
      
      try {
         setLoading(true)
      const res = await fetch(
        `${API_URL}markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
      );
      if(!res.ok) throw new Error("failed to fetch data");
      const data = await res.json();
      console.log(data)
      setCoins(data)
      
      } catch (error) {
        setError(error.message)
        
      }finally{
        setLoading(false);
      }
     
    }

    getData();
    
  },[limit,filter])

  
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Home coins={coins} limit={limit} setLimit={setLimit} filter={filter} setFilter={setFilter} loading={loading} error={error}/>}/>
    <Route path='/about' element={<AboutPage/>}/>
    <Route path="/coin/:id" element={<CoinDetail/>}/>
    <Route path="*" element={<h1>Not founded</h1>}/>
    </Routes>
    </>
  );
}

export default App