import { game } from "./players";
import { Hand } from "./hand/hand";

export default function Battlefield() {
    return (
        <div className="battlefield">
            {players}
        </div>
    );
}


const players = game.map((player)=>{
    return(
    <div key={player.name} className="player">
        <div className="avatar">
            <div>
                {player.life}
            </div>
            <br></br>
            <div>
                {player.name}
            </div>
        </div>
        <Hand isMain={player.main} />
    </div>
    )
})

