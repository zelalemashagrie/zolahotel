import React from "react";
import { Box, Typography, Grid, Card, CardContent } from "@mui/material";
import hallImg from "../assets/hall.png";
import fdImg from "../assets/fd.png";
import roomImg from "../assets/room.png";
import catrImg from "../assets/catr.png";
import transImg from "../assets/trans.png";
import swmImg from "../assets/swm.png";


function Service() {
  const services = [
    {
      title: "Fine Dining",
      description: "Enjoy a wide variety of delicious meals prepared by top chefs.",
      image: fdImg,
    },
    {
      title: "Swimming Pool",
      description: "Relax and enjoy our hotel swimming pool for leisure and fitness.",
      image: swmImg,
    },
    {
      title: "Catering Service",
      description: "We provide catering for events, parties, and special occasions.",
      image: catrImg,
    },
    {
      title: "Room Service",
      description: "Convenient and quick room service for our in-house guests.",
      image: roomImg,
    },
    {
      title: "Event Hosting",
      description: "Host meetings, celebrations, or special gatherings in our hotel halls.",
      image: hallImg,
    },
    {
      title: "Transport Service",
      description: "Reliable transport services for your convenience.",
      image: transImg,
    },
  ];

  return (
    <Box p={0}>
      <Typography variant="h4" gutterBottom>
        Our Services
      </Typography>
      <Typography variant="body1" paragraph>
        At Zelalem Hotel, we offer a wide range of services to make your stay comfortable and enjoyable. Explore our main services below:
      </Typography>

      <Grid container spacing={1}>
        {services.map((service, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ minHeight: "200px", backgroundColor: "#f5f5f5" }}>
              <CardContent>
                <Box
                  component="img"
                  src={service.image}
                  alt={service.title}
                  sx={{
                    width: "100%",
                    borderRadius: 2,
                    mb: 2,
                    objectFit: "cover",
                    maxHeight: 200,
                  }}
                />
                <Typography variant="h6" gutterBottom>
                  {service.title}
                </Typography>
                <Typography variant="body2">{service.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Service;
