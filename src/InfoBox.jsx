import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({ weather }) {
  let HOT_URL =
    "https://images.unsplash.com/photo-1781625195617-6c099d471f9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let COLD_URL =
    "https://plus.unsplash.com/premium_photo-1671127303910-754ac2224c7a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  let RAIN_URL =
    "https://media.istockphoto.com/id/472784066/photo/monsoon-over-kolkata.webp?a=1&b=1&s=612x612&w=0&k=20&c=tBFS70k3IOnu9KTQpTvaX4YcYlAopW1McMzTh1IbQ-c=";
  return (
    <div>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={
            weather.humidity > 80
              ? RAIN_URL
              : weather.temp > 15
                ? HOT_URL
                : COLD_URL
          }
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {weather.city}{" "}
            <i>
              {weather.humidity > 80
                ? <ThunderstormIcon />
                : weather.temp > 15
                  ? <SunnyIcon />
                  : <AcUnitIcon />}
            </i>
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
                <b>
                  <i style={{ fontSize: "medium" }}>{weather.weather}</i>
                </b>{" "}
                &nbsp; and feels like {weather.feels_like} &deg; C
              </p>
            </div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
