import * as yup from 'yup';

/** What the contact form sends. Checked in the browser and again on the server. */
export const contactSchema = yup
  .object({
    name: yup.string().trim().required().max(100).label('Name'),
    email: yup.string().trim().required().email().max(200).label('Email'),
    company: yup.string().trim().max(150).default('').label('Company'),
    message: yup.string().trim().required().max(5000).label('Message'),
  })
  .required();

export type ContactFields = yup.InferType<typeof contactSchema>;
