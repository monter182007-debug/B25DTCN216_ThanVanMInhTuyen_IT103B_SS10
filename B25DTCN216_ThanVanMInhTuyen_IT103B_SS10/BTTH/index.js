let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

// Chuc namg 1 duyet cau thu
/**
 * Hàm hiển thị danh sách cầu thủ
 * @param {*} squads Mảng chứa danh sách cầu thủ
 * @author TVMT (18/02/2007)
 */
const renderDate = (squads) => {
  squads.forEach((squad) => {
    console.log(
      `Mã [${squad.id}] - [${squad.name}] ([${squad.position}]): [${squad.goals}] bàn`,
    );
  });
};

// Chuc nang 2 Thêm cầu thủ mới (Create)
/**
 * Ham them moi cau thu
 * @param {*} squads Mảng chứa danh sách cầu thủ cần thêm
 * @param {*} player Thông tin cầu thủ cần thêm
 */
const createPlayer = (squads, player) => {
  squads.unshift(player);
};

// Chức năng 3: Tìm cầu thủ theo ID (Read/Find)
/**
 * Ham tim kiem cau thu theo id
 * @param {*} squad  Mang chua danh sach cau thu can tim kiem
 * @param {*} id Id nhap vao de tim kiem cau thu trong mang
 * @returns In ra thong tin cau thu
 */
const findPlayer = (squad, id) => {
  const player = squad.find((player) => {
    return player.id === id;
  });
  return player;
};

//Chức năng 4: Cập nhật thành tích (Update)
/**
 * Ham cap nhap thanh tich cau thu theo id
 * @param {*} squad Mang chua danh sach cau thu can cap nhat
 * @param {*} id Id nhap vao de tim kiem cau thu can cap nhat ban thang
 */
const updateGoal = (squad, id) => {
  // Tim kiem vi tri cua phan tu trong mang
  const playerIndex = squad.findIndex((player) => player.id === id);
  if (playerIndex !== -1) {
    //TIm thay
    squad[playerIndex].goals += 1;
    alert(
      `Đã cập nhật bàn thắng cho cầu thủ ${squad[playerIndex].name} thành ${squad[playerIndex].goals}`,
    );
  } else {
    alert("Lỗi: Không tìm thấy cầu thủ!");
  }
};

//Chức năng 5: Chuyển nhượng cầu thủ (Delete)
/**
 * Ham chuyen nhuong cau thu
 * @param {*} squad Mang danh sach cau thu can chuyen nhuong
 * @param {*} id  Id nhap vao de tim kiem cau thu can chuyen nhuong
 */
const deletePlayer = (squad, id) => {
  const playerIndex = squad.findIndex((player) => player.id === id);
  if (playerIndex !== -1) {
    alert(
      `Đã chuyển nhượng cầu thủ [${squad[playerIndex].name}] khỏi đội bóng!`,
    );
    squad.splice(playerIndex, 1);
  } else {
    alert(`Ko tim thay cau thu trong danh sach!!`);
  }
};

let chocie;
do {
  chocie = +prompt(`
        --- FOOTBALL MANAGER PRO ---
            1. Xem đội hình
            2. Thêm cầu thủ
            3. Tìm kiếm (theo ID)
            4. Cập nhật bàn thắng
            5. Xóa cầu thủ (Chuyển nhượng)
            0. Thoát
        ---------------------------------
            Nhập vào lựa chọn của bạn:
        `);

  switch (chocie) {
    case 1:
      renderDate(squad);
      break;
    case 2:
      // Lay thong tin tu nguoi dung
      const name = prompt("Nhap ten cau thu: ");
      const goals = +prompt("So ban thang: ");
      const position = prompt("Nhap ten vi tri: ");
      const id = squad.length + 1;

      //Gom tat ca thong tin thanh 1 doi tuong
      const newPlayer = {
        id,
        name,
        position,
        goals,
      };
      // Goi ham them moi
      createPlayer(squad, newPlayer);
      alert("Them cau thu thanh cong!");
      break;
    case 3:
      const playerId = +prompt("Nhap id can tim kiem: ");
      const resultFind = findPlayer(squad, playerId);

      if (resultFind !== undefined) {
        console.log(
          `Tìm thấy cầu thủ: Mã [${resultFind.id}] - ${resultFind.name} (${resultFind.position}) - ${resultFind.goals} bàn`,
        );
      } else {
        console.log(`=> Không tìm thấy cầu thủ có ID là ${playerId}`);
      }
      break;
    case 4:
      let updatePlayerId = +prompt("Nhập vào id cầu thủ vừa ghi bàn: ");
      updateGoal(squad, updatePlayerId);
      break;
    case 5:
      const deleteId = +prompt("Nhập ID cầu thủ cần chuyển nhượng (xóa): ");
      deletePlayer(squad, deleteId);
      break;
    case 0:
      alert("Thoat chuong trinh!!!");
      break;
    default:
      alert("Lựa chọn của bạn ko hợp lệ");
      break;
  }
} while (chocie !== 0);
