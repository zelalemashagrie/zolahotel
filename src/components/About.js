// src/components/About.js
import React, { useContext } from "react";
import { Box, Typography, Button } from "@mui/material";
import { LanguageContext } from "../context/LanguageContext";

function About() {
  const { t, changeLanguage, language } = useContext(LanguageContext);

  return (
    <Box p={3}>
      {/* Language switch */}
      <Box textAlign="right" mb={2}>

      </Box>

      <Typography variant="h4" gutterBottom>
        {t("aboutTitle")}
      </Typography>

      <Typography variant="body1" paragraph>
        {t("aboutDescription")}
      </Typography>

      <Typography variant="h6" gutterBottom>
        {t("ourMissionTitle")}
      </Typography>
      <Typography variant="body1" paragraph>
        {t("ourMissionDescription")}
      </Typography>

      <Typography variant="h6" gutterBottom>
        {t("ourVisionTitle")}
      </Typography>
      <Typography variant="body1" paragraph>
        {t("ourVisionDescription")}
      </Typography>

      <Typography variant="h6" gutterBottom>
        {t("whyChooseUsTitle")}
      </Typography>
      <Typography variant="body1">
        {t("whyChooseUsItems")}
      </Typography>
    </Box>
  );
}

export default About;
