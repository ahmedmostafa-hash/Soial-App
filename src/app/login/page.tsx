'use client';
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import CircularProgress from "@mui/material/CircularProgress"; 
import { useFormik } from "formik";
import * as Yup from "yup";

import { useRouter } from "next/navigation";
import { LoginDate } from "@/interfaces/LoginDate";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@/lib/Slices/AuthSlice";
import { AppDispatch, RootState } from "@/lib/store";
import { useEffect } from "react";

export default function Login() {

  const dispatch = useDispatch<AppDispatch>()
  let { error, isError, isLoading, isSuccess, token } =
    useSelector((state: RootState) => state.auth)

  const router = useRouter()

  useEffect(() => {
    if (isSuccess && token != '') {
      router.push('/')
    }
  }, [token])

  let initialValues: LoginDate = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const { errors, touched, handleSubmit, handleChange, handleBlur, values } = useFormik({
    initialValues,
    onSubmit: () => {
    
      setTimeout(() => {
        dispatch(login(values))
      }, 1500);
    },
    validationSchema,
  });

  return (
    <>
      <Container
        maxWidth="sm"
        sx={{
          mt: 6,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={8}
          sx={{
            p: 4,
            width: "100%",
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            textAlign="center"
            fontWeight="bold"
            pb={2}
          >
            Login
          </Typography>

          {isError && (
            <Typography color="error" textAlign="center" mb={2}>
              {error}
            </Typography>
          )}

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>

              <TextField
                id="email"
                name="email"
                label="Email Address"
                variant="outlined"
                type="email"
                fullWidth
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />

              <TextField
                id="password"
                name="password"
                label="Password"
                variant="outlined"
                type="password"
                fullWidth
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
              />

              <Button
                variant="contained"
                size="large"
                type="submit"
                disabled={isLoading}
                sx={{
                  mt: 2,
                  py: 1.2,
                  fontSize: "16px",
                  fontWeight: "bold",
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                   backgroundColor:"#ff6b6b",
                  '&:hover': {
                    backgroundColor: '#ff4757',
                  },
                  gap: 1,
                }}
              >
                {isLoading ? (
                  <>
                    <CircularProgress size={22} color="inherit" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>

            </Stack>
          </form>
        </Paper>
      </Container>
    </>
  );
}
