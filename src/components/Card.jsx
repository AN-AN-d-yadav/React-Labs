import React from "react";

function Card(props) {
  // console.log(props)

  return (
    <>
  
      <div className="col-sm-4 my-4">
        <div className="card bg-dark text-light h-100">
          <div className="d-flex justify-content-center my-3">
            <div className="img-container rounded-circle">
              <img
                src={props.image}
                className="card-img-top image rounded-circle"
                alt=""
              />
            </div>
          </div>

          <div className="card-body">
            <h5 className="card-title">{props.name}</h5>
            <p className="card-text">
              
              {props.description}
            </p>
            <a href="#" className="btn btn-primary form-control">
              View Profile
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
