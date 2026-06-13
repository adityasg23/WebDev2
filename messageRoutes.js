console.log("messageRoutes loaded");
const express = require("express");
const router = express.Router();

const Message = require("../models/Message");

router.post("/", async (req, res) => {
  try {
    const msg = new Message(req.body);

    await msg.save();

    res.json({
      success: true,
      message: "Message created",
      data: msg
    });

  } catch (err) {
    console.log("POST ERROR:", err);

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});
router.get("/:id", async (req, res) => {
  try {
    const messages = await Message.find({
      userId: req.params.id
    });

    res.json(messages);

  } catch (err) {
    console.log("GET ERROR:", err);

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});
router.get("/:id", async (req, res) => {
  const messages = await Message.find({
    userId: req.params.id
  });

  res.json(messages);
});
router.put("/notes/:id", async (req, res) => {
  try {
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      success: true,
      message: "Message updated",
      data: updated
    });
  } catch (err) {
    console.log("PUT ERROR:", err);

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Message deleted"
    });

  } catch (err) {
    console.log("DELETE ERROR:", err);

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});
module.exports = router;