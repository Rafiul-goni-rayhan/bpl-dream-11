import React from 'react'
import { FaUser } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";
const SelectedCard = ({players ,handleDeleteSelectedPlayer,ind}) => {
  return (
    <div> <div
              key={ind}
              className="flex items-center gap-5 justify-between p-10"
            >
              <div>
                <img
                  src={players.playerImage}
                  alt={players.playerName}
                  className="h-[100px] w-auto rounded-md "
                />
                <div>
                  <h2 className="flex items-center gap-3 font-bold text-3xl">
                    {" "}
                    <FaUser /> {players.playerName}
                  </h2>
                  <p>{players.playerType}</p>
                </div>
              </div>
              <button
                className="btn text-red-500"
                onClick={() => handleDeleteSelectedPlayer(players)}
              >
                <MdDelete />
              </button>
            </div></div>
  )
}

export default SelectedCard