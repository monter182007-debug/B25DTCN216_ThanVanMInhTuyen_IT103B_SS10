const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2021-2022": { matches: 30, goals: 18, assists: 3, yellowCards: 5 },
      "2022-2023": { matches: 16, goals: 1, assists: 0, yellowCards: 2 },
      "2023-2024": { matches: 31, goals: 35, assists: 11, yellowCards: 4 }, // Mùa giải đỉnh nhất của CR7 ở Al Nassr
    },
  },
];
/**
 * Ham loc cau thu de in bao cao
 * @param {*} playerName Ten cau thu can bao cao
 * @param {*} teamHistory Mang danh sach cac cau thu can bao bao
 * @returns tao ra 1 object
 */
const generatePlayerSeasonReport = (playerName, teamHistory) => {
  //Loc ra ten cau thu can bao  cao
  const findPlayer = teamHistory.find((player) => player.name === playerName);
  if (!findPlayer) {
    return `Không tìm thấy cầu thủ ${playerName}`;
  }
  //Cac bien de luu gia tri tinh toans
  let tMatches = 0;
  let tGoals = 0;
  let tAssists = 0;
  let tYellowCards = 0;
  //Bien de luu mua giai tot nhat
  let bestSeasonName = "";
  let maxGoals = -1;
  let maxAssists = -1;
  //Dung for in de duyet qua tung doi tuong trong mang
  for (let key in findPlayer.seasons) {
    let currentStats = findPlayer.seasons[key];

    tMatches += currentStats.matches;
    tGoals += currentStats.goals;
    tAssists += currentStats.assists;
    tYellowCards += currentStats.yellowCards;

    if (currentStats.goals > maxGoals) {
      maxGoals = currentStats.goals;
      maxAssists = currentStats.assists;
      bestSeasonName = key;
    } else if (currentStats.goals === maxGoals) {
      if (currentStats.assists > maxAssists) {
        maxAssists = currentStats.assists;
        bestSeasonName = seasonName;
      }
    }
  }
  // Tinh trung binh
  let avgGoals = +(tGoals / tMatches).toFixed(2);
  let avgAssists = +(tAssists / tMatches).toFixed(2);

  return {
    name: findPlayer.name,
    position: findPlayer.position,
    nationality: findPlayer.nationality,
    careerStats: {
      totalMatches: tMatches,
      totalGoals: tGoals,
      totalAssists: tAssists,
      totalYellowCards: tYellowCards,
      averageGoalsPerMatch: avgGoals,
      averageAssistsPerMatch: avgAssists,
      bestSeason: {
        season: bestSeasonName,
        goals: maxGoals,
        assists: maxAssists,
      },
    },
  };
};
console.log(generatePlayerSeasonReport("Messi", teamHistory));
console.log(generatePlayerSeasonReport("Ronaldo", teamHistory));
