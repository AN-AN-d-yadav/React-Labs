import React from 'react'
import Card from './Card'

function CardPage(props) {
    // console.log(props.employees)
    
  return (
    <>
        <div className="container-fluid min-vh-100  bg-black text-light">
            <div className="row">
                <div className="col-sm-10 mx-auto">
                    <div className="row mb-5 ">
                        <div className="col-sm-12">
                            <h1 className='my-2'>Our Employees</h1>
                        </div>
                    </div>
                    
                    <div className="row">
                        

                            {
                                props.employees.map((elem , index)=>{
                                return <Card key = {index} name={elem.name} image={elem.image} description={elem.description} />        
                            
                                })

                            }
                                
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default CardPage

