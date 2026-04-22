import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import {Col, Container, Row, Table} from 'react-bootstrap';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";




function App() {

  let[formData,setformData]=useState(
    {
      uname:'',
      uemail:'',
      uphone:'',
      umessage:'',
      index:'',
    }
  );

  let[userData,setuserData]=useState([])

  let getValue = (event)=>{
    let oldData = {...formData}
    let inputName = event.target.name;
    let inputValue = event.target.value;
    oldData[inputName] = inputValue;
    setformData(oldData);
  }

  let handleSubmit = (event)=>{

    let currentuserformData = {
      uname: formData.uname,
      uemail: formData.uemail,
      uphone: formData.uphone,
      umessage: formData.umessage,
    }

    let checkfilterUser=userData.filter((v)=>v.uemail == formData.uemail || v.uphone == formData.uphone) 
    
    if(checkfilterUser.length ==1 ){
      toast.error("Email & phone already exist");
    }else{
      let olduserData = [...userData,currentuserformData]
    setuserData(olduserData);
    setformData(
      {
      uname:'',
      uemail:'',
      uphone:'',
      umessage:'',
      index:'',
    }
  )
    }
    event.preventDefault();
  }
  
  let deleteRow = (indexNumber)=>{
    let filterdataafterDelete = userData.filter((v,i)=> i!==indexNumber);
    toast.success("Data Delete");
    setuserData(filterdataafterDelete);
  }
  return (  
      <Container fluid>
        <ToastContainer/>
        <Container style={{backgroundColor:"#333333", marginTop:"40px", color:"white"}}>
          <Row>
            <Col className='text-center py-5'>
              <h1>Enquiry Now</h1>
            </Col>
          </Row>

          <Row>
            <Col lg={5}>
              
              <form onSubmit={handleSubmit}>
                {userData.length}
                <div className='pb-3'>
                  <label className='form-label'>Name</label>
                  <input type='text'  className='form-control' name='uname' value={formData.uname} onChange={getValue}/>
                </div>
                <div className='pb-3'>
                  <label className='form-label'>Email</label>
                  <input type='email'  className='form-control' name='uemail' value={formData.uemail} onChange={getValue}/>
                </div>
                <div className='pb-3'>
                  <label className='form-label'>Phone</label>
                  <input type='text'  className='form-control' name='uphone' value={formData.uphone} onChange={getValue}/>
                </div>
                <div className='pb-3'>
                  <label className='form-label'>Message</label>
                  <textarea typeof='text' className='form-control' rows="3" id='' name='umessage' value={formData.umessage} onChange={getValue}/>
                </div>
            
                <button className='btn btn-primary' style={{backgroundColor:"#FFD700", color:"black"}}>
                  {formData.index !== '' ? 'Update' : 'Save'}
                </button>
              </form>
            </Col>

            <Col lg={7}>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Action</th>
                  </tr>
                </thead>
              <tbody>
              {userData.length >=1 ?
                userData.map((obj,i)=>{
                return(
                  <tr key={i}>
                    <td>{i}</td>
                    <td>{obj.uname}</td>
                    <td>{obj.uemail}</td>
                    <td>{obj.uphone}</td>
                    <td>{obj.umessage}</td>
                    <td>
                      <button style={{backgroundColor:"#FFD700"}}>Edit</button>
                      <button onClick={()=>deleteRow(i)} style={{backgroundColor:"#FFD700"}}>Delete</button>
                    </td>
                  </tr>
                  )
                  })
                 :
                <tr>
                  <td colSpan={6}>No data found</td>  
                </tr>
              }
              </tbody>
              </Table>
            </Col>
          </Row>
        </Container>
      </Container>
  );
}

export default App;
