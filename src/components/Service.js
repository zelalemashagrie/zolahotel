import React, { useContext } from "react";
import enData from "../locales/en.json";
import amData from "../locales/am.json";
import { LanguageContext } from "../context/LanguageContext";

import { Box, Typography, Grid, Card, CardContent } from "@mui/material";
import hallImg from "../assets/hall.png";
import fdImg from "../assets/fd.png";
import roomImg from "../assets/room.png";
import catrImg from "../assets/catr.png";
import transImg from "../assets/trans.png";
import swmImg from "../assets/swm.png";

function Service() {
  const { language } = useContext(LanguageContext); // 👈 get current language
  const t = language === "en" ? enData : amData;     // 👈 select correct JSON

  const services = [
    {
      title: t.services.list[0].title,
      description: t.services.list[0].description,
      image: fdImg,
    },
    {
      title: t.services.list[1].title,
      description: t.services.list[1].description,
      image: swmImg,
    },
    {
      title: t.services.list[2].title,
      description: t.services.list[2].description,
      image: catrImg,
    },
    {
      title: t.services.list[3].title,
      description: t.services.list[3].description,
      image: roomImg,
    },
    {
      title: t.services.list[4].title,
      description: t.services.list[4].description,
      image: hallImg,
    },
    {
      title: t.services.list[5].title,
      description: t.services.list[5].description,
      image: transImg,
    },
  ];

  return (
    <Box p={0}>
      <Typography variant="h4" gutterBottom>
        {t.services.heading}
      </Typography>
      <Typography variant="body1" paragraph>
        {t.services.intro}
      </Typography>

      <Grid container spacing={1}>
        {services.map((service, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ minHeight: "200px", backgroundColor: "#f5f5f5" }}>
              <CardContent>
                {service.image && (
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
                )}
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
