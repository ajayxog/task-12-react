import React from 'react';

function UserCard(props) {
  return (
    <div className="user-card">
      <div className="card-header">
        <h2>{props.name}</h2>
        <span className="role-badge">{props.role}</span>
      </div>
      <div className="card-body">
        <p><strong>City:</strong> {props.city}</p>
        <p><strong>Age:</strong> {props.age}</p>
        <p><strong>Contact:</strong> {props.contact}</p>
      </div>
    </div>
  );
}

export default UserCard;