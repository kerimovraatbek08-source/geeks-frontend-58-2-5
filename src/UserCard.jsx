import React from "react";

const UserCard = ({ user }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        borderRadius: "10px",
      }}
    >
      <img src={user.img} alt={user.name} width="100" />
      <h3>{user.name}</h3>
      <p>Возраст: {user.age}</p>
      <p>Город: {user.city}</p>
      <p>Статус: {user.active ? "Активный" : "Неактивный"}</p>
    </div>
  );
};

export default UserCard;
