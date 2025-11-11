export function Hand({isMain} : {isMain: boolean}){
    if(isMain){
        return(
            <div className="hand">
                
            </div>
        )
    }
    else{
        return null
    }
}

