export interface League {
  id: string;
  name: string;
}

export const leagues: League[] = [
  { id: "laliga", name: "La Liga" },
  { id: "seriea", name: "Serie A" },
  { id: "bundesliga", name: "Bundesliga" },
  { id: "ligue1", name: "Ligue 1" },
  { id: "premier", name: "Premier League" },
];

export const getLeagueImage = (leagueName: string) => {
  switch (leagueName) {
    case "Premier League":
      return require("../assets/images/premier-league.png");
    case "La Liga":
      return require("../assets/images/la-liga.png");
    case "Bundesliga":
      return require("../assets/images/bundesliga.png");
    case "Serie A":
      return require("../assets/images/Serie_A.png");
    case "Ligue 1":
      return require("../assets/images/ligue-1.png");
    default:
      return require("../assets/images/la-liga.png");
  }
};
