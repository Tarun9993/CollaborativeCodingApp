import React from "react";
import Avatar from "react-avatar";

const Client = ({ userName }) => {
  const safeName = userName ? userName.toString() : "Anonymous";


  return (
    <div className="mb-2 flex items-center">
      <Avatar
        name={safeName}
        size={50}
        round="10px"
        className="mr-3"
      />
      <span className="mx-2 text-white">{safeName}</span>
    </div>
  );
};

export default Client;
