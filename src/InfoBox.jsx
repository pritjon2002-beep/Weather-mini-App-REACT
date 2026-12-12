import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

export default function InfoBox({ weather }) {
  return (
    <div>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image="https://images.unsplash.com/photo-1464660439080-b79116909ce7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {weather.city}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            component={"span"}
          >
            <div>
              <p>Temparature = {weather.temp} &deg; C</p>
              <p>Humidity = {weather.humidity}</p>
              <p>Min-Temp ={weather.temp_min} </p>
              <p>Max-Temp ={weather.temp_max} </p>
              <p>
                The Weather can be described as &nbsp;
                <b >
                  <i style={{fontSize: "medium"}}>{weather.weather}</i>
                </b> &nbsp;
                and feels like {weather.feels_like} &deg; C
              </p>
            </div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
