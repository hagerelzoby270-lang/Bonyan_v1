

import { useState } from "react";

function  FormDashboard ({ setIsDraft }){
  
 const [formData, setFormData] = useState({
  email: "",
  password: "",
});
const handleChange = (e) => {

  const updatedData = {
    ...formData,
    [e.target.name]: e.target.value,
  };

  setFormData(updatedData);

  const hasData = Object.values(updatedData)
    .some(value => value.trim() !== "");

  setIsDraft(hasData);
};

return (

<div className="container">



<form>
  <div className="form-group">
    <label for="exampleInputEmail1">Email address</label>
   <input
  type="email"
  className="form-control"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Enter email"
/>
    <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
  </div>
  <div className="form-group">
    <label for="exampleInputPassword1">Password</label>
  <input
  type="password"
  className="form-control"
  name="password"
  value={formData.password}
  onChange={handleChange}
  placeholder="Password"
/>
  </div>
  <div className="form-group form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>


</div>


)





};
export default FormDashboard;