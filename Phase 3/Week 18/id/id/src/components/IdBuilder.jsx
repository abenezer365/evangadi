import React from 'react'

function Id(props) {
    const { name, age, occupation, profileImage } = props;

    return (
      <div className="id-card">
        <div className="id-header">Personal ID</div>
        <div className="id-image">
          <img src={profileImage} alt={`${name}'s profile`} />
        </div>
        <div className="id-info">
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Age:</strong> {age}</p>
          <p><strong>Occupation:</strong> {occupation}</p>
        </div>
      </div>
    );
}

export default Id
