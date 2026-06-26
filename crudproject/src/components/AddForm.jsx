import React, { use, useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';



function AddForm() {
    const [name,Setname]=useState("")
    const [age,Setage]=useState("")
    const [designation,Setdesignation]=useState("")
    const [salary,Setsalary]=useState("")
    const Navigate=useNavigate();
    // console.log(name,age,designation,salary)
    const Addemployee=async (e)=>{
        e.preventDefault()
        const body ={name,age,designation,salary} 
        try{
            const result =await axios.post("http://localhost:5000/addEmp",body)
            console.log(result)
            alert("Employee registered successfully");
            Navigate("/")
        }
        catch(e){
          console.log(e.response) 
          alert(e.response.data.message)
        } 
       }
  return (
    <div>
        <Form className="mt-5 w-50 m-auto" onSubmit={Addemployee}>
        <Row>
        <Form.Label column lg={2}>
          NAME
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Name of employee" onChange={((e)=>Setname(e.target.value)) }/>
        </Col>
      </Row>
      <br />
      <Row>
        <Form.Label column lg={2}>
          AGE
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Age" onChange={((e)=>Setage(e.target.value))}/>
        </Col>
      </Row>
      <br />
      <Row>
        <Form.Label column lg={2}>
          DESIGNATION
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Designation" onChange={((e)=>Setdesignation(e.target.value))}/> 
        </Col>
      </Row>
      <br />
      <Row>
        <Form.Label column lg={2}>
          SALARY
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="Salary"  onChange={((e)=>Setsalary(e.target.value))}/>
            <div className='d-flex justify-content-center'>
           <Button variant="success" type='submit'>SAVE</Button>
           </div>
        </Col>
        
      </Row>
      <br />
      </Form>
    </div>
  )
}

export default AddForm
