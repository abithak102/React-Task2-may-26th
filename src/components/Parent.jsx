import React from "react";
import Child from "./Child";
import "./style.css";

function Parent() {
  return (
    <div className="container">
      <h1>React Props Task</h1>

      <div className="card-container">

        <Child
          name="Baby"
          age="22"
          role="Frontend Developer"
          location="Kozhikode"
          skills="React, JavaScript, CSS"
        />

        <Child
          name="Abitha"
          age="24"
          role="UI/UX Designer"
          location="Kochi"
          skills="Figma, Photoshop, Canva"
        />

        <Child
          name="Amal"
          age="26"
          role="Backend Developer"
          location="Bangalore"
          skills="Node.js, Express, MongoDB"
        />

      </div>
    </div>
  );
}

export default Parent;