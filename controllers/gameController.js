const games = [];

const showGames = (req, res) => {
  res.render("games", { title: "Videojuegos Populares", games });
};
const addGame = (req, res) => {
  const { title, platform, genre, releaseYear, rating } = req.body;
  games.push({ title, platform, genre, releaseYear, rating });
  res.redirect("/games");
};
module.exports = {
  showGames,
  addGame
};
