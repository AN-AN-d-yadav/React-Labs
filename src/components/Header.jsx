import React from 'react'

function Header(props) {
  console.log(props)
  return (
    <div>
      <div className="row">
        <div className="col-sm-12  d-flex justify-content-around bg-primary-subtle text-black py-3">
            <div>logo</div>
            <div className="d-flex justify-content-between w-50">
                <span>{props.name}</span>
                <span>{props.gender}</span>
                <span>{props.city}</span>
                <span>{props.age}</span>
                <span>content</span>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Header


