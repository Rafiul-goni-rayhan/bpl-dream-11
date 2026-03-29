import React from "react";
import Players from "../players/Players";
import { FaUser, FaFlag } from "react-icons/fa6";
// import Card from '../../ui/card';
import Card from "../../ui/Card";
import SelectedPlayers from "./../players/selectedPlayers/SelectedPlayers";
const AvailablePlayers = ({
  players,
  setCoin,
  coin,
  SelectedPlayers,
  setSelectedPlayers,
}) => {
  // console.log(players, "players");
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4">
      {players.map((player ,ind) => {
        // console.log(players);
        return (
          <Card
            key={ind}
            player={player}
            setCoin={setCoin}
            coin={coin}
            SelectedPlayers={SelectedPlayers}
            setSelectedPlayers={setSelectedPlayers}
          ></Card>
        );
      })}
    </div>
  );
};

export default AvailablePlayers;
