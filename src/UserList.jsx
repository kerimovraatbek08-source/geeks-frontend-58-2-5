import React from "react";
import UserCard from "./UserCard";

const UserList = () => {
  const users = [
    {
      name: "Алексей",
      age: 25,
      city: "Москва",
      active: true,
      img: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Мария",
      age: 30,
      city: "Санкт-Петербург",
      active: false,
      img: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Иван",
      age: 22,
      city: "Казань",
      active: true,
      img: "https://i.pravatar.cc/150?img=3",
    },
  ];

  return (
    <div className="list">
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  );
};

export default UserList;
