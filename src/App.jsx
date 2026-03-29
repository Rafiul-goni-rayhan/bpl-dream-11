import { Suspense, useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Banner from "./Components/HomePage/Banner/Banner";
import Players from "./Components/HomePage/players/Players";
import { ToastContainer } from "react-toastify";

//eikhan theke player e data pathabo
const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const [coin, setCoin] = useState(50000);

  const playersPromise = fetchPlayer();

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>

      <Suspense
        fallback={<span className="loading loading-dots loading-xl"></span>}
      >
        <Players
          playersPromise={playersPromise}
          setCoin={setCoin}
          coin={coin}
        ></Players>
      </Suspense>

       <ToastContainer />
    </>
  );
}

export default App;
