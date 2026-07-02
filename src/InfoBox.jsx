import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import hotImage from '../HOT.jpg';
import coldImage from '../COLD.jpg';
import rainImage from '../RAIN.jpg';
import "./InfoBox.css";

export default function InfoBox({ info }) {

    const selectedImage = info?.humidity > 80 ? rainImage : info?.temp > 15 ? hotImage : coldImage;

    return (
        <div className="InfoBox">
            <br />
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        component="img"
                        sx={{ height: 140, objectFit: 'cover' }}
                        src={selectedImage}
                        alt="Weather condition"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info?.city || "Delhi"}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Temperature = {info?.temp ?? 25.05}&deg;C</p>
                            <p>Humidity = {info?.humidity ?? 47}</p>
                            <p>Min Temperature = {info?.tempMin ?? 25.05}&deg;C</p>
                            <p>Max Temperature = {info?.tempMax ?? 25.05}&deg;C</p>
                            <p>Feels like = {info?.feelsLike ?? 24.84}&deg;C</p>
                            <p>The weather can be described as {info.weather}</p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}