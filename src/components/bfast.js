// src/components/Lunch.js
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
  DialogActions,
} from "@mui/material";

function Bfast() {
  const [lunchItems, setLunchItems] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [currentFood, setCurrentFood] = useState({
    id: null,
    name: "",
    price: "",
    description: "",
    photo: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  // ➕ Add Food
  const handleAddFood = () => {
    setCurrentFood({ id: null, name: "", price: "", description: "", photo: "" });
    setIsEditing(false);
    setOpenDialog(true);
  };

  // ✏️ Edit Food
  const handleEditFood = (food) => {
    setCurrentFood(food);
    setIsEditing(true);
    setOpenDialog(true);
  };

  // 📷 Upload Image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentFood((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // 💾 Save or Update Food
  const handleSave = () => {
    if (isEditing) {
      setLunchItems((prev) =>
        prev.map((item) => (item.id === currentFood.id ? currentFood : item))
      );
    } else {
      setLunchItems((prev) => [...prev, { ...currentFood, id: Date.now() }]);
    }
    setOpenDialog(false);
  };

  // ❌ Delete with confirmation
  const confirmDelete = (id) => {
    setDeleteId(id);
    setDeleteDialog(true);
  };

  const handleDelete = () => {
    setLunchItems((prev) => prev.filter((food) => food.id !== deleteId));
    setDeleteDialog(false);
    setDeleteId(null);
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
       Breakfast Menu-List
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={handleAddFood}
        sx={{ mb: 3 }}
      >
        Add Breakfast Item
      </Button>

      <Grid container spacing={3}>
        {lunchItems.map((food) => (
          <Grid item xs={12} md={4} key={food.id}>
            <Card>
              {food.photo && (
                <CardMedia
                  component="img"
                  height="200"
                  image={food.photo}
                  alt={food.name || "Lunch"}
                />
              )}
              <CardContent>
                 <Typography variant="h6" sx={{ color: "red" }}>
                  Food Name : {food.name || "Unnamed Food"}
                  </Typography>

                  <Typography variant="subtitle1" sx={{ color: "green", fontWeight: "bold" }}>
                  Cost Price : {food.price || "No price"}
                  </Typography>

                                                           
                <Typography variant="body2" color="text.secondary">
                  {food.description || "No description available"}
                </Typography>
                <Box mt={2} display="flex" gap={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="primary"
                    onClick={() => handleEditFood(food)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => confirmDelete(food.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ➕ Add/Edit Food Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{isEditing ? "Edit Lunch Item" : "Add Lunch Item"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Food Name"
            fullWidth
            value={currentFood.name}
            onChange={(e) =>
              setCurrentFood((c) => ({ ...c, name: e.target.value }))
            }
          />
          <TextField
            margin="dense"
            label="Price"
            type="text"   // ✅ allows letters + numbers
            fullWidth
            value={currentFood.price}
            onChange={(e) =>
              setCurrentFood((c) => ({ ...c, price: e.target.value }))
            }
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={currentFood.description}
            onChange={(e) =>
              setCurrentFood((c) => ({ ...c, description: e.target.value }))
            }
          />

          <Box mt={2} display="flex" flexDirection="column" gap={1}>
            <Button variant="contained" component="label">
              Upload Photo
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </Button>

            {currentFood.photo && (
              <Box mt={2}>
                <img
                  src={currentFood.photo}
                  alt="Preview"
                  style={{ width: "100%", maxHeight: 200, objectFit: "cover" }}
                />
              </Box>
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            {isEditing ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ❌ Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Are you sure you want to delete this item?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>No</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Bfast;
