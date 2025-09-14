import express from "express";
import {
  deleteNotes,
  getAllNotes,
  getNotesDetail,
  postNotes,
  updateNotes,
} from "../controllers/notesController.js";
const router = express.Router();
// first get request
router.get("/", getAllNotes);

router.post("/", postNotes);

router.get("/:id", getNotesDetail);

router.put("/:id", updateNotes);

router.delete("/:id", deleteNotes);

export default router;
