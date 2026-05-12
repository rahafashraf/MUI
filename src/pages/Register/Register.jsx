import React, { useState } from 'react'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, TextField, Button, Paper, Container, Alert, Stack } from '@mui/material'

function Register() {
  const navigate = useNavigate()
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email format').required('Required'),
    name: Yup.string().required('Required'),
    username: Yup.string().required('Required'),
    password: Yup.string().min(8).required('Required'),
    confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Match pass').required('Required'),
  })

  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 4 }}>
      <Paper elevation={3} sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
          Register
        </Typography>

        {submitSuccess && <Alert severity="success" sx={{ mb: 2 }}>Account created successfully! Redirecting...</Alert>}

        <Formik
          initialValues={{ name: '', email: '', username: '', password: '', confirmPassword: '' }}
          validationSchema={validationSchema}
          onSubmit={() => {
            setSubmitSuccess(true)
            setTimeout(() => {
              navigate('/products')
            }, 2000)
          }}
        >
          {({ errors, touched, handleChange, handleBlur, values }) => (
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  fullWidth
                  name="name"
                  label="Full Name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.name && Boolean(errors.name)}
                  helperText={touched.name && errors.name}
                />

                <TextField
                  fullWidth
                  name="email"
                  label="Email Address"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                />

                <TextField
                  fullWidth
                  name="username"
                  label="Username"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.username && Boolean(errors.username)}
                  helperText={touched.username && errors.username}
                />

                <TextField
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && Boolean(errors.password)}
                  helperText={touched.password && errors.password}
                />

                <TextField
                  fullWidth
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                  helperText={touched.confirmPassword && errors.confirmPassword}
                />

                <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 2, py: 1.5 }}>
                  Create Account
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  )
}

export default Register
