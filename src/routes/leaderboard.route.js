const express = require("express");
const router = express.Router();
const leaderBoardController = require("../controllers/leaderboard.controller");

router.get("/", leaderBoardController.getLeaderBoard);

module.exports = router;
