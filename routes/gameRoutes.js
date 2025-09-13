const express = require("express");
const router = express.Router();
const gameController = require("../controllers/gameController");

router.get("/", gameController.showGames);
router.post("/", gameController.addGame);

module.exports = router;
