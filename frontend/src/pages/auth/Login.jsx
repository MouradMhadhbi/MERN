import { Form, Button } from "react-bootstrap";
import "./Login_Register.css";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { clearError, login } from "../../JS/features/authSlice";
import { useNavigate } from "react-router-dom";
import Spiner from "../../components/Spiner";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, errors, success } = useSelector((state) => state.auth);
  const [newuser, setNewuser] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setNewuser({ ...newuser, [e.target.name]: e.target.value });
  };
  const handlelogin = (e) => {
    e.preventDefault(); //stop refresh
    //dispatch login action

    dispatch(
      login({ email: newuser.email, password: newuser.password, navigate })
    );
  };
  useEffect(() => {
    if (errors) {
      setTimeout(() => {
        errors.forEach((err) => toast.error(err.message));
        dispatch(clearError());
      }, 1000);
    }
  }, [errors, dispatch]);
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        toast.success(success);
        // console.log(success);
      }, 1);

      return () => clearTimeout(timer);
    }
  }, [success]);

  if (loading) return <Spiner />;
console.log(success)
  return (
    <div className="formLogin">
      <h1>Login</h1>
      <Form onSubmit={handlelogin}>
        <Form.Group className="mb-3">
          <Form.Control
            type="email"
            placeholder="Enter email"
            name="email"
            value={newuser.email}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control
            type="password"
            placeholder="Password"
            name="password"
            value={newuser.password}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit" disabled={loading}>
          Login
        </Button>
      </Form>
    </div>
  );
};

export default Login;
