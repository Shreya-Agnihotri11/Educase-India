import {
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Button,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import "../Styles/Signup.css";

export default function Signup() {
  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      password: "",
      company: "",
      agency: "",
    },
  });
  const navigate = useNavigate();

  const fieldStyle = {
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
  };

  const onSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    navigate("/profile");
  };

  return (
    <div className="signup-box">
      <div className="heading-row">
        <div className="heading">
          Create your <br />
          PopX account
        </div>

        <IconButton onClick={() => navigate("/")} className="back-btn">
          <ArrowBackIcon />
        </IconButton>
      </div>

      <form className="form-box" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="fullName"
          control={control}
          rules={{ required: "Full name is required" }}
          render={({ field }) => (
            <TextField
              {...field}
              label={
                <>
                  Full Name <span className="required">*</span>
                </>
              }
              variant="outlined"
              placeholder="Enter Full Name"
              InputLabelProps={{ shrink: true }}
              sx={fieldStyle}
              error={!!errors.fullName}
              helperText={errors.fullName?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        <Controller
          name="phone"
          control={control}
          rules={{
            required: "Phone number is required",
            pattern: {
              value: /^[0-9]+$/,
              message: "Only numbers allowed",
            },
            minLength: {
              value: 10,
              message: "Must be 10 digits",
            },
            maxLength: {
              value: 10,
              message: "Must be 10 digits",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label={
                <>
                  Phone number <span className="required">*</span>
                </>
              }
              variant="outlined"
              placeholder="Enter Phone Number"
              InputLabelProps={{ shrink: true }}
              sx={fieldStyle}
              error={!!errors.phone}
              helperText={errors.phone?.message || " "}
              size="small"
              fullWidth
              inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
            />
          )}
        />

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
              label={
                <>
                  Email address <span className="required">*</span>
                </>
              }
              variant="outlined"
              placeholder="Enter Email Address"
              InputLabelProps={{ shrink: true }}
              sx={fieldStyle}
              error={!!errors.email}
              helperText={errors.email?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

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
              label={
                <>
                  Password <span className="required">*</span>
                </>
              }
              variant="outlined"
              placeholder="Enter Password"
              InputLabelProps={{ shrink: true }}
              sx={fieldStyle}
              error={!!errors.password}
              helperText={errors.password?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        <Controller
          name="company"
          control={control}
          rules={{ required: "Company name is required" }}
          render={({ field }) => (
            <TextField
              {...field}
              label={<>Company name</>}
              variant="outlined"
              placeholder="Enter Company Name"
              InputLabelProps={{ shrink: true }}
              sx={fieldStyle}
              error={!!errors.company}
              helperText={errors.company?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        <Controller
          name="agency"
          control={control}
          rules={{ required: "Please select an option" }}
          render={({ field }) => (
            <FormControl error={!!errors.agency}>
              <FormLabel>
                Are you an Agency?<span className="required">*</span>
              </FormLabel>
              <RadioGroup row {...field}>
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
          )}
        />

        <Button
          type="submit"
          variant="contained"
          className="submit-btn"
          disabled={!isValid}
          sx={{
            backgroundColor: "#6C2EFF",
            textTransform: "none",
            borderRadius: "8px",
            padding: "12px",
            opacity: isValid ? 1 : 0.6,
          }}
        >
          Create Account
        </Button>
      </form>
    </div>
  );
}
