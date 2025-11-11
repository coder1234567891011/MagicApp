import { game } from "./players";

export default function Battlefield() {
    return (
        <div className="battlefield">
            {players}
        </div>
    );
}


const players = game.map((player)=>{
    return(
    <div className="player">
        <div className="avatar">
        <div>
            {player.life}
        </div>
        <br></br>
        <div>
            {player.name}
        </div>
        </div>
    </div>
    )
})

