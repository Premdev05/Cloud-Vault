import { useState } from "react";
import "./Signuppage.css";
import { Navigate, Link } from "react-router-dom";
import { RegisterApi } from "../services/api";
import { isAuthenticated } from "../services/auth";
import { storeUserData } from "../services/storage";
import Navbar from "../Components/Navbar";

export default function Signuppage() {
  const initialStateErrors = {
    email: { required: false },
    password: { required: false },
    name: { required: false },
    custom_error: null,
  };

  const [errors, setErrors] = useState(initialStateErrors);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    let errors = initialStateErrors;
    let hasErrors = false;

    if (!inputs.name.trim()) {
      errors.name.required = true;
      hasErrors = true;
    }
    if (inputs.email == "") {
      errors.email.required = true;
      hasErrors = true;
    }
    if (inputs.password == "") {
      errors.password.required = true;
      hasErrors = true;
    }

    if (!hasErrors) {
      setLoading(true);

      RegisterApi(inputs)
        .then((response) => {
          storeUserData(response.data.idToken);
        })
        .catch((err) => {
          if (err.response.data.error.message == "Email_EXISTS") {
            setErrors({ ...errors, custom_error: "Email already exists." });
          } else if (
            String(err.response.data.error.message).includes("WEAK_PASSWORD")
          ) {
            setErrors({
              ...errors,
              custom_error: "Password should be at least 6 characters.",
            });
          }
        })
        .finally(() => {
          setLoading(false);
          <Navigate to="/dashboard" />
        });
    }
    setErrors({ ...errors });
  };

  const [inputs, setInputs] = useState({
    email: "",
    password: "",
    name: "",
  });

  const handleInput = (event) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value });
  };

  if (isAuthenticated()) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div>
      <Navbar />
      <section className="float-left w-full py-12.5 ">
        <div className="container">
          <div className="row">
            <div className="col register-sec">
              <h2 className="text-center">Signup</h2>
              <form onSubmit={handleSubmit} action="" className="register-form">
                <div className="form-group">
                  <label htmlFor="exampleInputEmail" className="text-uppercase">
                    Name
                  </label>
                  <input
                    type="text"
                    onChange={handleInput}
                    className="form-control"
                    name="name"
                    id=""
                  />
                  {errors.name.required ? (
                    <span className="text-danger">Name is required.</span>
                  ) : null}
                </div>
                <div className="form-group">
                  <label htmlFor="exampleInputEmail" className="text-uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    onChange={handleInput}
                    className="form-control"
                    name="email"
                    id=""
                  />
                  {errors.email.required ? (
                    <span className="text-danger">Email is required.</span>
                  ) : null}
                </div>
                <div className="form-group">
                  <label
                    htmlFor="exampleInputPassword1"
                    className="text-uppercase"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    onChange={handleInput}
                    className="form-control"
                    name="password"
                    id=""
                  />
                  {errors.password.required ? (
                    <span className="text-danger">Password is required.</span>
                  ) : null}
                </div>
                <div className="form-group">
                  <span className="text-danger">
                    {errors.custom_error ? <p>{errors.custom_error}</p> : null}
                  </span>
                  {loading ? (
                    <div className="text-center">
                      <div
                        className="spinner-border text-primary "
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    </div>
                  ) : null}
                  <input
                    type="submit"
                    className="btn btn-login float-right"
                    disabled={loading}
                    value="Register"
                  />
                </div>
                <div className="clearfix"></div>
                <div className="form-group">
                  Already have account ? Please <Link to="/signin">Login</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
