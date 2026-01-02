import { Form, Button } from "react-bootstrap";
import "./Login_Register.css";
import { useEffect, useState } from "react";
import { register } from "../../JS/features/authSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const Register = () => {
  const [newuser, setNewuser] = useState({
    userName: "",
    email: "",
    password: "",
    phone: "",
    roleTitre: "",
    file: null,
  });
  const dispatch = useDispatch();
  const handleChange = (e) => {
    setNewuser({ ...newuser, [e.target.name]: e.target.value });
  };
  const handleFileChange = (e) => {
    setNewuser({ ...newuser, file: e.target.files[0] });
  };
  const { loading, success } = useSelector((state) => state.auth);
  if (loading) return <Spiner />;
  const handleSRegister = (e) => {
    e.preventDefault(); //stop refresh
    //dispatch register action
    const data = new FormData();
    data.append("userName", newuser.userName);
    data.append("email", newuser.email);
    data.append("password", newuser.password);
    data.append("phone", newuser.phone);
    data.append("roleTitre", newuser.roleTitre);
    if (newuser.file) data.append("profilePic", newuser.file);
    dispatch(register(data));
    setNewuser({
      userName: "",
      email: "",
      password: "",
      phone: "",
      roleTitre: "",
      file: null,
    });
  };
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        toast.success(success);
        console.log(success);
      }, 1);

      return () => clearTimeout(timer);
    }
  }, [success]);
  return (
    <div className="formRegister">
      <Form onSubmit={handleSRegister}>
        {/* ---------------USERNAME---------------- */}
        <Form.Group className="mb-3">
          <Form.Label>User name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter User Name"
            name="userName"
            value={newuser.userName}
            onChange={handleChange}
            required
          />
        </Form.Group>
        {/* ---------------EMAIL---------------- */}
        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            name="email"
            value={newuser.email}
            onChange={handleChange}
            required
          />
        </Form.Group>
        {/* ---------------PASSWORD---------------- */}
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            name="password"
            value={newuser.password}
            onChange={handleChange}
            required
          />
        </Form.Group>
        {/* ---------------PHONE---------------- */}
        <Form.Group className="mb-3">
          <Form.Label>Phone</Form.Label>
          <Form.Control
            type="text"
            placeholder="Phone"
            name="phone"
            value={newuser.phone}
            onChange={handleChange}
            required
          />
        </Form.Group>
        {/* ---------------PROFILE PICTURE---------------- */}
        <Form.Group className="mb-3">
          <Form.Label>Profile Picture</Form.Label>
          <Form.Control
            type="file"
            placeholder="Profile Picture"
            name="profilePic"
            onChange={handleFileChange}
            required
          />
        </Form.Group>
        {/* ---------------ROLE---------------- */}
        <Form.Select
          aria-label="Default select example"
          name="roleTitre"
          value={newuser.roleTitre}
          onChange={handleChange}
          required
        >
          <option>Role</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">User</option>
          <option value="MODERATOR">Moderator</option>
        </Form.Select>
        <Button
          variant="primary"
          type="submit"
          disabled={
            loading ||
            !newuser.userName ||
            !newuser.email ||
            !newuser.password ||
            !newuser.phone ||
            !newuser.roleTitre ||
            !newuser.file
          }
        >
          Submit
        </Button>
      </Form>
    </div>
  );
};

export default Register;
