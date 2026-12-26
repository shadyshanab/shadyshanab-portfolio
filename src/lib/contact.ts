import * as yup from 'yup';
import type { Dictionary } from '@/i18n/dictionaries';

/** What the contact form sends. Checked in the browser and again on the server. */
export const contactSchema = (errors: Dictionary['contact']['errors']) =>
  yup
    .object({
      name: yup.string().trim().required(errors.nameRequired).max(100, errors.nameLong),
      email: yup.string().trim().required(errors.emailRequired).email(errors.emailInvalid).max(200, errors.emailLong),
      company: yup.string().trim().max(150, errors.companyLong).default(''),
      message: yup.string().trim().required(errors.messageRequired).max(5000, errors.messageLong),
    })
    .required();

export type ContactFields = yup.InferType<ReturnType<typeof contactSchema>>;
