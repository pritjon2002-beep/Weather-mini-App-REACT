import { Button, TextField } from "@mui/material";

export default function SearchBox() {
  return (
    <div>
      <form action="">
        <TextField id="standard-basic" label="Enter City Name" variant="outlined" size="medium" />
        <br /><br />
        <Button variant="outlined" size="large">Search City</Button>
      </form>
      <br /><br />
    </div>
  );
}
