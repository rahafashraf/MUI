import React, { useState } from 'react'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Link,
  Paper,
  TextField,
  Typography,
} from '@mui/material'

const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
  agree: false,
}

const validationSchema = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format')
    .required('Email address is required'),
  phone: Yup.string().optional(),
  message: Yup.string()
    .min(10, 'Message must be at least 10 characters')
    .max(500, 'Message cannot exceed 500 characters')
    .required('Message is required'),
  agree: Yup.boolean().oneOf([true], 'You must agree to the Terms of Service and Privacy Policy'),
})

function ContactUs() {
  const [success, setSuccess] = useState(false)

  const onSubmit = (values, { resetForm }) => {
    setSuccess(true)
    resetForm()
    setTimeout(() => setSuccess(false), 5000)
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: { xs: 3, sm: 5 } }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 1 }}>
          Send Us a Message
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Please fill in the form below to get in touch with us.
        </Typography>

        {success && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Thank you! We will get back to you soon.
          </Alert>
        )}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
          validateOnBlur
          validateOnChange={false}
        >
          {({ errors, touched, values, isSubmitting, handleChange, handleBlur }) => (
            <Form>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                <TextField
                  name="firstName"
                  label="First Name"
                  value={values.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.firstName && Boolean(errors.firstName)}
                  helperText={touched.firstName && errors.firstName}
                  fullWidth
                />

                <TextField
                  name="lastName"
                  label="Last Name"
                  value={values.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.lastName && Boolean(errors.lastName)}
                  helperText={touched.lastName && errors.lastName}
                  fullWidth
                />

                <TextField
                  name="email"
                  label="Email Address"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                  fullWidth
                />

                <TextField
                  name="phone"
                  label="Phone Number (optional)"
                  type="tel"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phone && Boolean(errors.phone)}
                  helperText={touched.phone && errors.phone}
                  fullWidth
                />

                <Box sx={{ gridColumn: '1 / -1' }}>
                  <TextField
                    name="message"
                    label="Message"
                    placeholder="Write your message here..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.message && Boolean(errors.message)}
                    helperText={
                      touched.message && errors.message ? errors.message : `${values.message.length}/500`
                    }
                    fullWidth
                    multiline
                    minRows={5}
                  />
                </Box>
              </Box>

              <FormControlLabel
                sx={{ mt: 2 }}
                control={
                  <Checkbox
                    name="agree"
                    checked={values.agree}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    I've read and agree with <Link href="#terms">Terms of Service</Link> and{' '}
                    <Link href="#privacy">Privacy Policy</Link>
                  </Typography>
                }
              />

              {touched.agree && errors.agree && (
                <Typography color="error" variant="caption" display="block" sx={{ mt: -0.5, mb: 2 }}>
                  {errors.agree}
                </Typography>
              )}

              <Button type="submit" variant="contained" size="large" fullWidth disabled={isSubmitting} sx={{ mt: 2 }}>
                Submit
              </Button>
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  )
}

export default ContactUs
