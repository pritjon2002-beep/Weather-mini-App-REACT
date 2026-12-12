import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    
    const[weatherInfo, setWeatherInfo] = useState("");

    let storeSearchboxInfo = (searchboxInfo)=>{
        setWeatherInfo(searchboxInfo);
    }
    
    return(
        <div>



            <div>
            <SearchBox getInfo = {storeSearchboxInfo} />
            <InfoBox weather = {weatherInfo} />
        </div>
        </div>
    )
}