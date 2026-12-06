import * as yup from "yup";

export const index = yup.object().shape({
  name: yup.string().trim().required("Name is required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  category: yup.string().trim().required("Category is required"),
  image: yup.string().url("Image must be a full URL").notRequired(),
});
