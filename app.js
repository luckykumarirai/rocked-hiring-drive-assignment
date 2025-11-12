
const app = require('./server');
const cors = require("cors");
const videoRoute = require("./src/routes/video.route");
const leaderboardRoute = require("./src/routes/leaderboard.route");

app.use(cors());

app.get('/heartbeat', (req, res) => {
  res.json({ status: 'ok' });
});

app.use("/rocked/v1/video", videoRoute);
app.use("/rocked/v1/leaderBoard", leaderboardRoute);

// TODO: implement the base route for the APIs
// app.use('/rocked/v1', () => {});