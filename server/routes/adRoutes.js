const express = require("express");
const router = express.Router();

router.post("/generate", (req, res) => {
  const { prompt, tone } = req.body;

  const caption = `This is a ${tone} ad for: ${prompt}`;
  const hashtags = "#AI #Marketing #Automation";

  res.json({
    imageUrl: "https://via.placeholder.com/500",
    caption,
    hashtags
  });
});

module.exports = router;