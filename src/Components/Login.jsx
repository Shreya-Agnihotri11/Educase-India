import "../Styles/Login.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import IconButton from "@mui/material/IconButton";

import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser?.email === data.email &&
      storedUser?.password === data.password
    ) {
      navigate("/profile");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-box">
      <div className="back-arrow">
        <IconButton
          onClick={() => navigate("/")}
          size="small"
          sx={{ color: "#000" }}
        >
          <ArrowBackIcon />
        </IconButton>
      </div>

      <div className="header-box">
        <div className="heading">
          Signin to your <br />
          PopX account
        </div>

        <div className="lorem">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
      </div>

      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        {/* Email */}
        <Controller
          name="email"
          control={control}
          rules={{
            required: "Email is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Invalid email address",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email Address"
              placeholder="Enter Email Address"
              variant="outlined"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={!!errors.email}
              helperText={errors.email?.message || " "}
              sx={{
                "& .MuiInputLabel-root": {
                  color: "#6C2EFF",
                  fontWeight: "bold",
                  padding: "0 4px",
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#ddd",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#6C2EFF",
                },
                "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#6C2EFF",
                },
              }}
            />
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={control}
          rules={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              type="password"
              placeholder="Enter Password"
              label="Password"
              variant="outlined"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              error={!!errors.password}
              helperText={errors.password?.message || " "}
              sx={{
                "& .MuiInputLabel-root": {
                  color: "#6C2EFF",
                  fontWeight: "bold",
                  padding: "0 4px",
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                },
              }}
            />
          )}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={!isValid}
          sx={{
            backgroundColor: "#6C2EFF",
            textTransform: "none",
            borderRadius: "8px",
            padding: "12px",
            marginTop: "16px",
            opacity: isValid ? 1 : 0.6,
          }}
        >
          Login
        </Button>
      </form>
    </div>
  );
}
