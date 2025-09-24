import React, { useContext } from "react";
import { Box, Typography, Link, IconButton, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import MusicNoteIcon from "@mui/icons-material/MusicNote"; // TikTok
import { LanguageContext } from "../context/LanguageContext";
import "./footer.css";

const Footer = () => {
  const { t } = useContext(LanguageContext); // Use translation function

  return (
    <Box component="footer" className="footer">
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={5}
        justifyContent="space-around"
        alignItems={{ xs: "center", md: "flex-start" }}
        className="footer-content"
      >
        {/* Contact Us */}
        <Box>
          <Typography variant="h6" gutterBottom>
            {t("contactUs")}
          </Typography>
          <Typography>{t("email")}: zelalemashagrie7@gmail.com</Typography>
          <Typography>{t("phone")}: +251-968-28-46-94</Typography>
          <Typography>{t("address")}: Addis Ababa, Ethiopia</Typography>
        </Box>

        {/* Follow Us */}
        <Box>
          <Typography variant="h6" gutterBottom>
            {t("followUs")}
          </Typography>
          <Stack direction="row" spacing={2} className="social-icons">
            <IconButton href="https://facebook.com">
              <FacebookIcon />
            </IconButton>
            <IconButton href="https://github.com">
              <GitHubIcon />
            </IconButton>
            <IconButton href="https://t.me">
              <TelegramIcon />
            </IconButton>
            <IconButton href="https://youtube.com">
              <YouTubeIcon />
            </IconButton>
            <IconButton href="https://tiktok.com">
              <MusicNoteIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* Others */}
        <Box>
          <Typography variant="h6" gutterBottom>
            {t("others")}
          </Typography>
          <Stack spacing={1} className="footer-links">
            <Link href="/about">{t("about")}</Link>
            <Link href="/service">{t("services")}</Link>
            <Link href="/contact">{t("contact")}</Link>
            <Link href="/privacy">{t("privacyPolicy")}</Link>
          </Stack>
        </Box>
      </Stack>

      {/* Bottom Note */}
      <Box textAlign="center" mt={4} className="footer-bottom">
        <Typography variant="body2">
          © {new Date().getFullYear()} {t("copyright")}
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
