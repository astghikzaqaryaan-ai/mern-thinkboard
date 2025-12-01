import * as yup from "yup";

export const userSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, 'name_to_short')
    .max(50, 'name_too_long')
    .matches(/^[a-zA-Z\s\-']+$/, 'invalid_name_format')
    .required('name_required'),
  email: yup
    .string()
    .trim()
    .email('invalid_email')
    .max(100, 'email_too_long')
    .required('email_required'),
  password: yup
    .string()
    .min(8, 'password_too_short')
    .max(128, 'password_too_long')
    .required('password_required')
});

export const loginSchema = yup.object({
 email: yup.string().trim().lowercase().email('invalid_email').required('email_required'),
 password: yup.string().min(8,'password_too_short').required('password_required')
})

export const forgotPasswordSchema = yup.object({
  email: yup.string().trim().lowercase().email('invalid_email').required('email_required')
});

export const changePasswordSchema = yup.object({
  email: yup.string().trim().lowercase().email('invalid_email').required('email_required'),
  newPassword: yup.string().min(8, 'password_too_short').required('newPassword_required'),
  confirmPassword: yup.string().oneOf([yup.ref('newPassword')], 'Passwords must match').required()
});

export const verifyOtpSchema = yup.object({
  email: yup.string().trim().lowercase().email('invalid_email').required('email_required'),
  otp: yup.string().length(6, 'invalid_otp').required('otp_required')
});


export const validateUser = (schema) => async (req, res, next) => {
  try {
    await schema.validate(req.body, { abortEarly: false });
    next();
  } catch (err) {
    const errors = {};
    err.inner.forEach((e) => {
      if (!errors[e.path]) errors[e.path] = e.message; 
    });
    return res.status(400).json({ errors });
  }
};
