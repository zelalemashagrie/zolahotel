import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

function Drinks() {
  const [foodItems, setFoodItems] = useState([
    // Example default items (you can start empty [])
    { id: 1, name: "Pizza", description: "Cheesy delight", price: "$12", image: "" },
    { id: 2, name: "Burger", description: "Beef burger with fries", price: "$8", image: "" },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [currentFood, setCurrentFood] = useState({
    id: null,
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [isEdit, setIsEdit] = useState(false);

  const handleAdd = () => {
    setCurrentFood({ id: null, name: "", description: "", price: "", image: "" });
    setIsEdit(false);
    setOpenDialog(true);
  };

  const handleEdit = (food) => {
    setCurrentFood(food);
    setIsEdit(true);
    setOpenDialog(true);
  };

  const handleDelete = (id) => {
    setFoodItems(foodItems.filter((item) => item.id !== id));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentFood({ ...currentFood, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (isEdit) {
      setFoodItems(
        foodItems.map((item) =>
          item.id === currentFood.id ? { ...currentFood } : item
        )
      );
    } else {
      setFoodItems([
        ...foodItems,
        { ...currentFood, id: Date.now() }, // generate unique id
      ]);
    }
    setOpenDialog(false);
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Our Food Menu
      </Typography> <p> Look at the following type of food name, price, description, and image carefully</p>
      <Button
        variant="contained"
        color="primary"
        onClick={handleAdd}
        sx={{ mb: 3 }}
      >
        Add Food
      </Button>

      <Grid container spacing={3}>
        {foodItems.map((food) => (
          <Grid item xs={12} md={6} lg={4} key={food.id}>
            <Card sx={{ maxWidth: 345 }}>
              {food.image && (
                <CardMedia
                  component="img"
                  height="140"
                  image={food.image}
                  alt={food.name}
                />
              )}
              <CardContent>
                <Typography variant="h6">{food.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {food.description}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ mt: 1, fontWeight: "bold" }}
                >
                  {food.price}
                </Typography>
                <Box mt={2} display="flex" justifyContent="space-between">
                  <Button
                    size="small"
                    variant="outlined"
                    color="primary"
                    onClick={() => handleEdit(food)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => handleDelete(food.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>{isEdit ? "Edit Food" : "Add Food"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Name"
            fullWidth
            value={currentFood.name}
            onChange={(e) =>
              setCurrentFood({ ...currentFood, name: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={currentFood.description}
            onChange={(e) =>
              setCurrentFood({ ...currentFood, description: e.target.value })
            }
          />
          <TextField
            margin="dense"
            label="Price"
            fullWidth
            value={currentFood.price}
            onChange={(e) =>
              setCurrentFood({ ...currentFood, price: e.target.value })
            }
          />
          <Box mt={2} display="flex" flexDirection="column" gap={1}>
            <Button variant="contained" component="label">
              Upload Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </Button>
            <TextField
              label="Image URL"
              fullWidth
              value={currentFood.image}
              onChange={(e) =>
                setCurrentFood({ ...currentFood, image: e.target.value })
              }
            />
          </Box>
          {currentFood.image && (
            <Box mt={2}>
              <img
                src={currentFood.image}
                alt="Preview"
                style={{
                  width: "100%",
                  maxHeight: "200px",
                  objectFit: "cover",
                }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            {isEdit ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Drinks;
