const players = [
  {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
    matches: 34,
    yellowCards: 2,
  },
  {
    name: "Ronaldo",
    position: "Forward",
    age: 39,
    goals: 30,
    assists: 10,
    matches: 38,
    yellowCards: 8,
  },
  {
    name: "Neymar",
    position: "Forward",
    age: 32,
    goals: 18,
    assists: 20,
    matches: 32,
    yellowCards: 3,
  },
  {
    name: "De Bruyne",
    position: "Midfielder",
    age: 33,
    goals: 8,
    assists: 25,
    matches: 35,
    yellowCards: 1,
  },
  {
    name: "Kante",
    position: "Midfielder",
    age: 33,
    goals: 2,
    assists: 5,
    matches: 36,
    yellowCards: 0,
  },
  {
    name: "Van Dijk",
    position: "Defender",
    age: 33,
    goals: 5,
    assists: 3,
    matches: 33,
    yellowCards: 2,
  },
  {
    name: "Alisson",
    position: "Goalkeeper",
    age: 31,
    goals: 0,
    assists: 1,
    matches: 37,
    yellowCards: 0,
  },
];

const generateRankingReport = (minMatches, teamPlayers) => {
  // BƯỚC 1: Lọc
  let qualifiedPlayers = teamPlayers.filter(
    (player) => player.matches >= minMatches,
  );

  // BƯỚC 2: Tính toán chỉ số (Sửa lại công thức chuẩn)
  let rankedPlayers = qualifiedPlayers.map((player) => {
    let perfScore = +((player.goals + player.assists) / player.matches).toFixed(
      2,
    );

    // CÔNG THỨC CHUẨN: Không nhân 10
    let effScore = +(perfScore - player.yellowCards / player.matches).toFixed(
      2,
    );

    return {
      ...player,
      performanceScore: perfScore,
      efficiencyScore: effScore,
    };
  });

  // BƯỚC 3: Sắp xếp (Trọng tài Đa cấp độ)
  rankedPlayers.sort((a, b) => {
    // VÒNG 1: Đọ Efficiency (Hiệu suất)
    if (b.efficiencyScore !== a.efficiencyScore) {
      return b.efficiencyScore - a.efficiencyScore;
    }

    // VÒNG 2: Đọ Performance (Chỉ chạy vào đây nếu Vòng 1 bằng điểm nhau)
    if (b.performanceScore !== a.performanceScore) {
      return b.performanceScore - a.performanceScore;
    }

    // VÒNG 3: Đọ Bàn thắng (Chỉ chạy vào đây nếu cả Vòng 1 và Vòng 2 đều bằng điểm)
    return b.goals - a.goals;
  });

  console.log(`XẾP HẠNG ĐỘI BÓNG (từ ${minMatches} trận trở lên)`);

  rankedPlayers.forEach((player, index) => {
    let nameFormatted = player.name;
    let effFormatted = player.efficiencyScore.toFixed(2);
    let perfFormatted = player.performanceScore.toFixed(2);

    console.log(
      `${index + 1}. ${nameFormatted} - Efficiency: ${effFormatted} | Performance: ${perfFormatted} | Goals: ${player.goals}`,
    );
  });

  console.log(`\nTổng số cầu thủ xếp hạng: ${rankedPlayers.length}`);

  if (rankedPlayers.length > 0) {
    console.log(`\nCầu thủ xuất sắc nhất: ${rankedPlayers[0].name}`);

    // Tính trung bình top 3
    let top3 = rankedPlayers.slice(0, 3);
    let sumEff = top3.reduce((sum, p) => sum + p.efficiencyScore, 0);
    let avgEff = (sumEff / top3.length).toFixed(2);

    console.log(`\nTrung bình efficiency top 3: ${avgEff}`);
  }
};

// Chạy thử
generateRankingReport(30, players);
