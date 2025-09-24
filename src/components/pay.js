// src/components/Pay.js
import React from "react";
import { Box, Typography, Button, Stack, Snackbar, Alert } from "@mui/material";

function Pay() {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setMessage(`Copied: ${text}`);
      setOpen(true);
    });
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 400, margin: "auto", textAlign: "center", border: "1px solid #ccc", borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>Payment Info</Typography>
      <Typography variant="subtitle1" gutterBottom>Name: Zelalem Ashagrie</Typography>

      <Stack spacing={2}>
        <Box>
          <Typography variant="h6">CBE</Typography>
          <Typography>Account: 100045678990</Typography>
          <Button variant="contained" onClick={() => handleCopy("100045678990")}>
            Copy Account
          </Button>
        </Box>

        <Box>
           <Typography variant="subtitle1" gutterBottom>Name: Zelalem Ashagrie</Typography>
          <Typography variant="h6">Tele Birr</Typography>
          <Typography>Phone: 0968286494</Typography>
          <Button variant="contained" onClick={() => handleCopy("0968286494")}>
            Copy Phone
          </Button>
        </Box>
      </Stack>

      <Snackbar open={open} autoHideDuration={2000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Pay;
