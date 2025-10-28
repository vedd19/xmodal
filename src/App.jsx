import { useEffect, useRef, useState } from 'react'
import './App.css'
import { Modal } from './components/Modal';

function App() {
  const [isModal, setIsModal] = useState(false);
  const [onClose, setOnClose] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    dob: ""
  })
  const backgroundRef
    = useRef(null);


  useEffect(() => {
    if (isModal && backgroundRef.current) {
      backgroundRef.current.style.backgroundColor = "lightgray"
      console.log(backgroundRef.current)

    }
  }, [isModal])


  const inputChangeHandler = (e) => {
    e.stopPropagation();

    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    // console.log(e.target.name)
    // console.log(formData)
  }

  const validation = () => {

    const today = new Date();

    if (!formData.email.includes('@') || !formData.email.includes('.com')) {
      alert("Invalid email");
      return false;
    }

    if (!formData.phone.length === 10) {
      alert("Invalid phone number");
      return false;
    }




    if (formData > today) {
      alert("Invalid date of birth");
      return false;
    }

    return true;

  }


  const handleFormSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(formData)

    if (!validation()) {
      return;
    } else {
      setFormData({
        username: "",
        email: "",
        phone: "",
        dob: ""
      })
    }



  }


  return (
    <div onClick={() => setIsModal(false)} style={{ height: "100vh", position: "relative" }} ref={backgroundRef} >
      <div style={{ textAlign: 'center' }}>
        <h1>User Details Modal</h1>
        <button className='open-form-button' onClick={(e) => {
          e.stopPropagation()
          setIsModal(true)
        }}
        >Open Form</button>
      </div>

      <Modal isModal={isModal}>
        <div className='form-div modal-content'>
          <h1 style={{ textAlign: "center" }}>Fill Details</h1>
          <form onSubmit={handleFormSubmit} className='form'>
            <div className="">
              <h3>Username:</h3>
              <input required value={formData.username} onChange={inputChangeHandler} name="username" id='username' type="text" />
            </div>
            <div className="">
              <h3>Email Address:</h3>
              <input required value={formData.email} onChange={inputChangeHandler} name='email' id='email' type="email" />
            </div>
            <div className="">
              <h3>Phone Number:</h3>
              <input required value={formData.phone} onChange={inputChangeHandler} name='phone' id='phone' type="number" />
            </div>
            <div className="">
              <h3>Date of Birth:</h3>
              <input required value={formData.date} onChange={inputChangeHandler} name='dob' id='dob' type="date" placeholder='dd-mm-yyyy' />
            </div>

            <button type='submit' className='submit-button' onClick={() => setIsModal(true)}>Submit</button>


          </form>
        </div>
      </Modal>
    </div>
  )
}

export default App
