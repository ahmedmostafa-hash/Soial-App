'use client';
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import { useFormik } from "formik";
import * as Yup from "yup";
import { RegisterDate } from "@/interfaces/RegisterDate";
import axios from "axios";
import { useRouter } from "next/navigation";


export default function Register() {
  const router = useRouter()

  let initialValues: RegisterDate = {
    name: "",
    email: "",
    password: "",
    rePassword: "",
    dateOfBirth: "",
    gender: "",
  };

  async function onSubmit(values: RegisterDate) {
    console.log(values)
   let {data}= await axios.post(`https://linked-posts.routemisr.com/users/signup`,values);

   if(data.message =='success'){
    router.push('/login')
   }
   
console.log(data)
  }


  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm password is required"),
    dateOfBirth: Yup.string()
      .required("Date of birth is required"),
    gender: Yup.string()
      .oneOf(["male", "female"])
      .required("Gender is required"),
  });

  const { errors, touched, handleSubmit, handleChange, handleBlur, values } = useFormik({
    initialValues,
    onSubmit,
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
            Create Account
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>

              <TextField
                id="name"
                name="name"
                label="Full Name"
                variant="outlined"
                fullWidth
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
              />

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

              <TextField
                id="rePassword"
                name="rePassword"
                label="Confirm Password"
                variant="outlined"
                type="password"
                fullWidth
                value={values.rePassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.rePassword && Boolean(errors.rePassword)}
                helperText={touched.rePassword && errors.rePassword}
              />

              <TextField
                id="dateOfBirth"
                name="dateOfBirth"
                label="Date of Birth"
                variant="outlined"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={values.dateOfBirth}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.dateOfBirth && Boolean(errors.dateOfBirth)}
                helperText={touched.dateOfBirth && errors.dateOfBirth}
              />

              <TextField
                id="gender"
                name="gender"
                label="Gender"
                variant="outlined"
                fullWidth
                select
                value={values.gender}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.gender && Boolean(errors.gender)}
                helperText={touched.gender && errors.gender}
              >
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
              </TextField>

              <Button
                variant="contained"
                size="large"
                type="submit"
                sx={{
                  mt: 2,
                  py: 1.2,
                  fontSize: "16px",
                  fontWeight: "bold",
                  borderRadius: 2,
                  backgroundColor:'#ff6b6b',
                  '&:hover': {
                    backgroundColor: '#ff4757',
                  },
                }}
              >
                Register
              </Button>
            </Stack>
          </form>
        </Paper>
      </Container>
    </>
  );
}
