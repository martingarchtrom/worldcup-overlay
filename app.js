const API_KEY = "TU_API_KEY";

async function updateMatch() {

  const response = await fetch(
    "https://api.football-data.org/v4/matches",
    {
      headers: {
        "X-Auth-Token": 0bcbb21acbe94dd6a18f8cee5dc7c9a5
      }
    }
  );

  const data = await response.json();

  const liveMatch =
    data.matches.find(
      m =>
        m.status === "IN_PLAY" ||
        m.status === "PAUSED"
    );

  if (!liveMatch) return;

  render({
    minute: liveMatch.minute || "",
    homeCode: liveMatch.homeTeam.tla,
    awayCode: liveMatch.awayTeam.tla,
    homeScore: liveMatch.score.fullTime.home ?? 0,
    awayScore: liveMatch.score.fullTime.away ?? 0
  });
}

updateMatch();

setInterval(updateMatch,15000);

const countryMap = {
  ARG:"ar",
  BRA:"br",
  USA:"us",
  CAN:"ca",
  MEX:"mx",
  ESP:"es",
  FRA:"fr",
  GER:"de",
  ENG:"gb"
};

homeFlag.src =
  `https://flagcdn.com/w80/${countryMap[homeCode]}.png`;

awayFlag.src =
  `https://flagcdn.com/w80/${countryMap[awayCode]}.png`;