import { Button, TextField } from "@mui/material";
import { useState } from "react";

export default function SearchBox({getInfo}) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "1c7f02ddc1e9c17dc2af85fb76bf8bff";

  let weatherInfo = async (searchCity) => {
    let response = await fetch(
      `${API_URL}?q=${searchCity}&appid=${API_KEY}&units=metric`,
    );

    if(!response.ok){
      throw new Error("city not found");
    }

    let jsonResponse = await response.json();
    console.log(jsonResponse);

    let results = {
      city: jsonResponse.name,
      temp: jsonResponse.main.temp,
      temp_min: jsonResponse.main.temp_min,
      temp_max: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feels_like: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };

    console.log(results);
    return results;
    
  };
  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async(event) => {
    event.preventDefault();
   try{
     console.log(city);
    setCity("");
    let cityWeatherInfo = await weatherInfo(city);
    getInfo(cityWeatherInfo);
   }catch(err){
    setError(true);
    setCity("");
   }
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <TextField
          id="standard-basic"
          value={city}
          label="Enter City Name"
          variant="outlined"
          size="medium"
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="outlined" size="large" type="submit">
          Search City
        </Button>
      </form>
      <br />
      <br />
    </div>
  );
}
