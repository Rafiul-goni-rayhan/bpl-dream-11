import React, { useState } from "react";
import { FaUser, FaFlag } from "react-icons/fa6";
import { toast } from "react-toastify";

const Card = ({
  player,
  setCoin,
  coin,
  SelectedPlayers,
  setSelectedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleChoosePlayer = () => {
    setIsSelected(true);
    let newCoin = coin - player.price;
    if (newCoin >= 0) {
      setCoin(coin - player.price);
    } else {
      // alert(" ");
      toast.warning(`Not enough coin to purchase this`);
      return;
    }
    toast.success(`${player.playerName} is selected`);
    setIsSelected(true);
    setSelectedPlayers([...SelectedPlayers, player]);
  };
  console.log(player);
  return (
    <div>
      {" "}
      <div className="Card bg-base-100 w-96 shadow-sm border ">
        <figure>
          <img src={player.playerImage} alt="Shoes" />
        </figure>
        <div className="Card-body">
          <h2 className="Card-title">
            <FaUser />
            {player.playerName}
          </h2>
          <div className="flex justify-between items-center">
            <div className="flex justify-between gap-2 items-center">
              <FaFlag />
              <p>{player.playarCountry}</p>
            </div>

            <button className="btn">{player.playerType}</button>
          </div>
          <div className="divider"></div>

          <h2 className="font-bold">Rating {player.rating}</h2>

          <div className="flex font-bold">
            <p>{player.battingStyle}</p>
            <p className="text-right">{player.blowingStyle}</p>
          </div>

          <div className="Card-actions justify-between items-center">
            <p className="font-semibold">price: $ {player.price}</p>

            <button
              className="btn"
              onClick={handleChoosePlayer}
              disabled={isSelected}
            >
              {isSelected ? "selected" : "Choose player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
