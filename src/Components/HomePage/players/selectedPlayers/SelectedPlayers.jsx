import React from "react";

// import SelectedPlayers from "./SelectedPlayers";
import Players from "./../Players";

import SelectedCard from "../../../ui/SelectedCard";

const SelectedPlayers = ({
  SelectedPlayer,
  setSelectedPlayer,
  setCoin,
  coin,
}) => {
  const handleDeleteSelectedPlayer = (players) => {
    // console.log(players);
    console.log(SelectedPlayer);

    const filteredPlayers = SelectedPlayer.filter(
      (selectedPlayer) => selectedPlayer.playerName != players.playerName,
    );

    setSelectedPlayer(filteredPlayers);

    setCoin(coin + players.price);
  };
  console.log(SelectedPlayer);
  return (
    <div>
      {SelectedPlayer.length === 0 ? (
        <div className="h-[400px] flex items-center flex-col">
          <h2>NO player selected yet</h2>
          <h2>Go to available tab to select players</h2>
        </div>
      ) : (
        SelectedPlayer.map((players, ind) => {
          return (
            <SelectedCard
              key={ind}
              players={players}
              handleDeleteSelectedPlayer={handleDeleteSelectedPlayer}
            ></SelectedCard>
          );
        })
      )}
    </div>
  );
};

export default SelectedPlayers;
