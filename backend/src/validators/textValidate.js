import * as yup from "yup";
import sanitizeHtml from "sanitize-html";

const cleanInput = (value) => {
  if (typeof value !== "string") return value;
  return sanitizeHtml(value, {
    allowedTags: [],     
    allowedAttributes: {},  
  }).trim();
};


export const sanitizedString = ({ min = 1, max = 100, required = true } = {}) => {
  let schema = yup.string()
    .transform(cleanInput)
    .min(min, `Minimum ${min} characters`)
    .max(max, `Maximum ${max} characters`);
  if (required) schema = schema.required("This field is required");
  return schema;
};
