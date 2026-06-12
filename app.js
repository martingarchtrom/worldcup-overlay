const API_KEY = "TU_API_KEY";

async function updateMatch() {

  const response = await fetch(
    "https://api.football-data.org/v4/matches",
    {
      headers: {
        "X-Auth-Token": "0bcbb21acbe94dd6a18f8cee5dc7c9a5"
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

let elapsedSeconds = 52 * 60 + 48;

setInterval(() => {
  elapsedSeconds++;

  const min = Math.floor(elapsedSeconds / 60);
  const sec = elapsedSeconds % 60;

  document.getElementById("clock").textContent =
    `${min}:${sec.toString().padStart(2, "0")}`;
}, 1000);

const countryMap = {
  ALG:"dz",
  ARG:"ar",
  AUS:"au",
  AUT:"at",
  BEL:"be",
  BIH:"ba",
  BRA:"br",
  CAN:"ca",
  CPV:"cv",
  CIV:"ci",
  COL:"co",
  COD:"cd",
  CRC:"cr",
  CUW:"cw",
  CZE:"cz",
  ECU:"ec",
  EGY:"eg",
  ENG:"gb",
  FRA:"fr",
  GER:"de",
  GHA:"gh",
  HAI:"ht",
  IRN:"ir",
  IRQ:"iq",
  JOR:"jo",
  JPN:"jp",
  KOR:"kr",
  MAR:"ma",
  MEX:"mx",
  NED:"nl",
  NZL:"nz",
  NOR:"no",
  PAN:"pa",
  PAR:"py",
  POR:"pt",
  QAT:"qa",
  KSA:"sa",
  SCO:"gb-sct",
  SEN:"sn",
  RSA:"za",
  ESP:"es",
  SUI:"ch",
  SWE:"se",
  TUN:"tn",
  TUR:"tr",
  USA:"us",
  URU:"uy",
  UZB:"uz"
};

  function render(data){

  document.getElementById("homeCode").textContent =
    data.homeCode;

  document.getElementById("awayCode").textContent =
    data.awayCode;

  document.getElementById("homeScore").textContent =
    data.homeScore;

  document.getElementById("awayScore").textContent =
    data.awayScore;

  document.getElementById("homeFlag").src =
    `https://flagcdn.com/w80/${countryMap[data.homeCode]}.png`;

  document.getElementById("awayFlag").src =
    `https://flagcdn.com/w80/${countryMap[data.awayCode]}.png`;
}