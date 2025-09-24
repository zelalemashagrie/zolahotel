// src/components/Home.js
import React, { useContext, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Stack,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from  "../context/LanguageContext";

import swmImg from "../assets/swm.png";
import zddImg from "../assets/zdd.png";
import fdImg from "../assets/fd.png";
import hallImg from "../assets/hall.png";

function Home() {
  const navigate = useNavigate();
  const { t, changeLanguage, language } = useContext(LanguageContext);

  const [items, setItems] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentItem, setCurrentItem] = useState({
    id: null,
    title: "",
    description: "",
    image: "",
  });

  const handleAdd = () => {
    setEditMode(false);
    setCurrentItem({ id: null, title: "", description: "", image: "" });
    setOpenDialog(true);
  };

  const handleEdit = (item) => {
    setEditMode(true);
    setCurrentItem(item);
    setOpenDialog(true);
  };

  const handleSave = () => {
    if (editMode) {
      setItems((prev) =>
        prev.map((i) => (i.id === currentItem.id ? currentItem : i))
      );
    } else {
      setItems((prev) => [...prev, { ...currentItem, id: Date.now() }]);
    }
    setOpenDialog(false);
  };

  const handleDelete = (id) => {
    if (window.confirm(t("confirmDelete"))) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentItem((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Box p={4}>
      {/* Language Switch */}
      <Box textAlign="right" mb={2}>
      
      </Box>

      <Typography variant="h4" gutterBottom textAlign="center">
        {t("Welcome To Zola Hotel")}
      </Typography>

      {/* Navigation Buttons */}
      <Stack direction="row" spacing={3} justifyContent="center" mb={4}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate("/bfast")}
        >
          {t("breakfast")}
        </Button>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate("/lunch")}
        >
          {t("lunch")}
        </Button>
        <Button
          variant="contained"
          color="success"
          onClick={() => navigate("/dinner")}
        >
          {t("dinner")}
        </Button>
      </Stack>

      {/* Add Item Button */}
      <Box textAlign="center" mb={3}>
        <Button variant="contained" color="info" onClick={handleAdd}>
          {t("addItem")}
        </Button>
      </Box>

      {/* User Added Items */}
      <Grid container spacing={3} mb={4}>
        {items.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card>
              {item.image && (
                <CardMedia
                  component="img"
                  height="140"
                  image={item.image}
                  alt={item.title}
                />
              )}
              <CardContent>
                <Typography variant="h6">
                  {item.title || t("noTitle")}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description || t("noDescription")}
                </Typography>
                <Stack direction="row" spacing={1} mt={2}>
                  <Button
                    variant="outlined"
                    color="success"
                    size="small"
                    onClick={() => handleEdit(item)}
                  >
                    {t("edit")}
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(item.id)}
                  >
                    {t("delete")}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Fixed Images */}
      <Grid container spacing={3} mb={4}>
        {[
          { src: swmImg, alt: t("swimming") },
           { src: zddImg, alt: t("the owner of hotel") },
          { src: fdImg, alt: t("food") },
          { src: hallImg, alt: t("hall") },
        ].map((img, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Box
              sx={{
                width: "100%",
                height: 200,
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>
            <Typography
              variant="subtitle1"
              align="center"
              mt={1}
              fontWeight="bold"
            >
              {img.alt}
            </Typography>
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editMode ? t("editItem") : t("addItem")}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label={t("title")}
            fullWidth
            value={currentItem.title}
            onChange={(e) =>
              setCurrentItem((c) => ({ ...c, title: e.target.value }))
            }
          />
          <TextField
            margin="dense"
            label={t("description")}
            fullWidth
            multiline
            rows={3}
            value={currentItem.description}
            onChange={(e) =>
              setCurrentItem((c) => ({ ...c, description: e.target.value }))
            }
          />
          <Box mt={2}>
            <Button variant="contained" component="label">
              {t("uploadImage")}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </Button>
            {currentItem.image && (
              <Box mt={2}>
                <img
                  src={currentItem.image}
                  alt="Preview"
                  style={{
                    width: "100%",
                    maxHeight: 200,
                    objectFit: "cover",
                  }}
                />
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>{t("cancel")}</Button>
          <Button onClick={handleSave} variant="contained">
            {editMode ? t("update") : t("save")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Home;
