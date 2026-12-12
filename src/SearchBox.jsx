import { Button, TextField } from "@mui/material";
import { useState } from "react";

export default function SearchBox() {
  const [city, setCity] = useState("");

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(city);

    setCity("");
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
