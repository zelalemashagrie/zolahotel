import React, { useState, useContext } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { LanguageContext } from "../context/LanguageContext"; // 👈 import

function Contact() {
  const { t } = useContext(LanguageContext); // 👈 use translations
  const [contacts, setContacts] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentContact, setCurrentContact] = useState({
    id: null,
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const handleOpen = () => {
    setEditMode(false);
    setCurrentContact({ id: null, name: "", phone: "", email: "", address: "" });
    setOpenDialog(true);
  };

  const handleSave = () => {
    if (editMode) {
      setContacts((prev) =>
        prev.map((c) => (c.id === currentContact.id ? currentContact : c))
      );
    } else {
      setContacts((prev) => [
        ...prev,
        { ...currentContact, id: Date.now() },
      ]);
    }
    setOpenDialog(false);
  };

  const handleEdit = (contact) => {
    setEditMode(true);
    setCurrentContact(contact);
    setOpenDialog(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      setContacts((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("contactList")}
      </Typography>

      <Button
        variant="contained"
        color="primary"
        sx={{ mb: 2 }}
        onClick={handleOpen}
      >
        {t("addContact")}
      </Button>

      {/* Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold", color: "red" }}>No</TableCell>
            <TableCell sx={{ fontWeight: "bold", color: "red" }}>{t("name")}</TableCell>
            <TableCell sx={{ fontWeight: "bold", color: "red" }}>{t("phone")}</TableCell>
            <TableCell sx={{ fontWeight: "bold", color: "red" }}>{t("email")}</TableCell>
            <TableCell sx={{ fontWeight: "bold", color: "red" }}>{t("address")}</TableCell>
            <TableCell sx={{ fontWeight: "bold", color: "red" }}>{t("actions")}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {contacts.map((contact, index) => (
            <TableRow key={contact.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{contact.name}</TableCell>
              <TableCell>{contact.phone}</TableCell>
              <TableCell>{contact.email}</TableCell>
              <TableCell>{contact.address}</TableCell>
              <TableCell>
                <Button
                  variant="outlined"
                  color="success"
                  size="small"
                  sx={{ mr: 1 }}
                  onClick={() => handleEdit(contact)}
                >
                  {t("edit")}
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(contact.id)}
                >
                  {t("delete")}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Dialog for Add/Edit Contact */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editMode ? t("editContact") : t("addContact")}
        </DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label={t("name")}
            fullWidth
            value={currentContact.name}
            onChange={(e) =>
              setCurrentContact((c) => ({ ...c, name: e.target.value }))
            }
          />
          <TextField
            margin="dense"
            label={t("phone")}
            fullWidth
            value={currentContact.phone}
            onChange={(e) =>
              setCurrentContact((c) => ({ ...c, phone: e.target.value }))
            }
          />
          <TextField
            margin="dense"
            label={t("email")}
            fullWidth
            value={currentContact.email}
            onChange={(e) =>
              setCurrentContact((c) => ({ ...c, email: e.target.value }))
            }
          />
          <TextField
            margin="dense"
            label={t("address")}
            fullWidth
            multiline
            rows={2}
            value={currentContact.address}
            onChange={(e) =>
              setCurrentContact((c) => ({ ...c, address: e.target.value }))
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>
            {t("cancel")}
          </Button>
          <Button onClick={handleSave} variant="contained">
            {editMode ? t("update") : t("save")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Contact;
