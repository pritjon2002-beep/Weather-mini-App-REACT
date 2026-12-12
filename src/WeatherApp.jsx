import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    
    const[weatherInfo, setWeatherInfo] = useState({
              city: "New York",
      temp:4.93 ,
      temp_min: 3.3,
      temp_max: 5.68,
      humidity: 58,
      feels_like: 0.35,
      weather: "clear sky",
    });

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