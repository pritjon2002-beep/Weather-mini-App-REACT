import { Button, TextField } from "@mui/material";

export default function SearchBox() {
  return (
    <div>
      <h1>SearchBox</h1>
      <form action="">
        <TextField id="standard-basic" label="City Name" variant="outlined" size="medium" />
        <br /><br />
        <Button variant="outlined" size="large">Search</Button>
      </form>
    </div>
  );
}
