import * as yup from "yup";

export const searchSchema = yup
    .string()
    .transform((value) => {
        if (!value) return "";
        let sanitized = value.replace(/<[^>]*>/g, ""); 
        sanitized = sanitized.replace(/[<>\/\\'"]/g, ""); 
        sanitized = sanitized.replace(/\s{2,}/g, " "); 
        sanitized = sanitized.trim().substring(0, 200); 
        return sanitized;
    })
    .max(200, "search_term_is_too_long");
