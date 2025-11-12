const express = require("express");
const router = express.Router();
const videoController = require("../controllers/video.controller");

router.get("/:video_id", videoController.getVideoDetails);
router.post("/", videoController.submitVideo);

module.exports = router;

