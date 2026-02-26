//Khai bao doi tuong
const user = {
  userName: "Nguyen Van A",
  age: 25,
  isMarried: true,
  email: "nva@gmail.com",
};

// Thao tac doc
//2.1 Truy cap thong qua ky tu "."
console.log(user.userName);

//2.2 Truy cap thong qua ["key"]
console.log("userName: ", user["userName"]);

// 2.3 Thao tac doc tat ca thong tin trong doi tuong
for (const key in user) {
  //console.log("key: ", key);
  console.log("key-Value: ", key, user[key]);
}

// 2.4 Lay ra danh sach cac key cua doi tuong (tra ve 1 mang)

console.log(Object.keys(user));
console.log(Object.values(user));
console.log("Danh sach key +value: ", Object.entries(user));

console.log("user trc khi them: ", user);

//3 Them key va value vao doi tuong
user.dateOfBirth = "20/1/1995";
console.log("user sau khi them :", user);

//4. Thao tac cap nhat doi tuong
user.userName = "Le Van B";
console.log("user sau khi cap nhat: ", user);

//5 Thao tac xoa key trong doi tuong: Dung khi xoa truong ko can thiet trc khi gui du lieu tu form,
delete user.isMarried;
console.log(user);
