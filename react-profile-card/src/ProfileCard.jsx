import React from "react";

export function ProfileCard(index, profiles) {
  return (
    <>
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        <h2>{profiles[index].name}</h2>
      </div>
    </>
  );
}
