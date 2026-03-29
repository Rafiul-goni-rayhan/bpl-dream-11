// import React from 'react'
import React, { use, useState } from "react";
import AvailablePlayers from "../Available Player/AvailablePlayers";
import SelectedPlayers from "./selectedPlayers/SelectedPlayers";
const Players = ({ playersPromise, setCoin, coin }) => {
  // console.log(playersPromise);
  const players = use(playersPromise);
  // console.log(players);

  const [selectedType, SetSelectedType] = useState("available");
  // console.log(selectedType, "selectedType");

  const [SelectedPlayer, setSelectedPlayer] = useState([]);

  return (
    <div className="container mx-auto my-[60px]">
      <div className="flex justify-between gap-4 items-center mb-[20px]">
        {selectedType === "available" ? (
          <h2 className="font-bold text-3xl">Available players</h2>
        ) : (
          <h2 className="font-bold text-3xl">
            Selected players ({SelectedPlayer.length}/{players.length})
          </h2>
        )}
        <div className="flex ">
          <button
            onClick={() => SetSelectedType("available")}
            className={`btn text-black ${selectedType === "available" ? "bg-[#E7FE29] " : ""}rounded-2xl rounded-r-none`}
          >
            Available player
          </button>

          <button
            onClick={() => SetSelectedType("selected")}
            className={`btn ${selectedType === "selected" ? "bg-[#d7e745] " : ""}rounded-2xl rounded-l-none`}
          >
            Selected({SelectedPlayer.length})
          </button>
        </div>
      </div>

      {selectedType === "available" ? (
        <AvailablePlayers
          players={players}
          setCoin={setCoin}
          coin={coin}
          setSelectedPlayers={setSelectedPlayer}
          SelectedPlayers={SelectedPlayer}
        ></AvailablePlayers>
      ) : (
        <SelectedPlayers SelectedPlayer={SelectedPlayer} setSelectedPlayer={setSelectedPlayer}></SelectedPlayers>
       
      )}
    </div>
  );
};

export default Players;
