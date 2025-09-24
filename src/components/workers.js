import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import swm from "../assets/swm.png"; // ✅ Import static image

function Workers() {
  const [workers, setWorkers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentWorker, setCurrentWorker] = useState({
    name: "",
    description: "",
    photo: ""
  });

  const handleAddWorker = () => {
    setCurrentWorker({ name: "", description: "", photo: "" });
    setOpenDialog(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentWorker((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setWorkers((prev) => [...prev, { ...currentWorker, id: Date.now() }]);
    setOpenDialog(false);
  };

  const handleDelete = (id) => {
    setWorkers((prev) => prev.filter((worker) => worker.id !== id));
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Our Workers
      </Typography>
      <Button variant="contained" color="primary" onClick={handleAddWorker} sx={{ mb: 3 }}>
        Add Worker
      </Button>

      <Grid container spacing={3}>
        {workers.map((worker) => (
          <Grid item xs={12} md={4} key={worker.id}>
            <Card>
              {/* Use uploaded photo or fallback to static swm.png */}
              <CardMedia
                component="img"
                height="200"
                image={worker.photo || swm}
                alt={worker.name || "Worker"}
              />
              <CardContent>
                <Typography variant="h6">{worker.name || "Unnamed Worker"}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {worker.description || "No description available"}
                </Typography>
                <Box mt={2}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => handleDelete(worker.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog to add/edit worker */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add Worker</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Name"
            fullWidth
            value={currentWorker.name}
            onChange={(e) => setCurrentWorker((c) => ({ ...c, name: e.target.value }))}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={currentWorker.description}
            onChange={(e) => setCurrentWorker((c) => ({ ...c, description: e.target.value }))}
          />

          <Box mt={2} display="flex" flexDirection="column" gap={1}>
            <Button variant="contained" component="label">
              Upload Photo
              <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
            </Button>

            <Box mt={2}>
              <img
                src={currentWorker.photo || swm}
                alt="Preview"
                style={{ width: "100%", maxHeight: 200, objectFit: "cover" }}
              />
            </Box>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Workers;
