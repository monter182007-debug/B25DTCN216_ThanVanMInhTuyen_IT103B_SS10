const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];

/**
 * Hàm phân tích quỹ lương cầu thủ
 * @param {*} minYears số năm thi đấu tối thiểu
 * @param {*} teamPlayers Mảng chứa danh sách cầu thủ
 * @returns Trả về object chứa thống kê
 */
const analyzeSalary = (minYears, teamPlayers) => {
  const qualifiedPlayers = teamPlayers.filter((player) => {
    return player.years >= minYears;
  });

  if (qualifiedPlayers.length === 0) {
    return {
      totalSalary: 0,
      highestPaid: null,
      lowestPaid: null,
    };
  }

  const totalSalary = qualifiedPlayers.reduce((sum, player) => {
    return sum + player.salary;
  }, 0);

  let highestPaidPlayer = qualifiedPlayers[0];
  let lowestPaidPlayer = qualifiedPlayers[0];

  qualifiedPlayers.forEach((player) => {
    if (player.salary > highestPaidPlayer.salary) {
      highestPaidPlayer = player;
    }

    if (player.salary < lowestPaidPlayer.salary) {
      lowestPaidPlayer = player;
    }
  });

  return {
    totalSalary: totalSalary,
    highestPaid: highestPaidPlayer,
    lowestPaid: lowestPaidPlayer,
  };
};

console.log("=== KẾT QUẢ TEST 1 ===");
console.log(analyzeSalary(10, players));

console.log("\n=== KẾT QUẢ TEST 2 ===");
console.log(analyzeSalary(30, players));
