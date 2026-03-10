// a version of the textinputbar component which works with formik and yup for form validation
// essentially equivalent to textinputbar but with validation
// additional props such as keyboard type etc. passed as otherProps
// encapsulates textinputbar and accompanying error messages

import React from "react";
import { useFormikContext } from "formik";

import TextInputBar from "./TextInputBar";
import FormErrorMessage from "./FormErrorMessage";

function FormInputBar({ name, ...otherProps }) {
  const { setFieldTouched, handleChange, errors, touched } = useFormikContext();

  return (
    <>
      <TextInputBar
        onChangeText={handleChange(name)}
        onBlur={() => setFieldTouched(name)}
        {...otherProps}
      ></TextInputBar>
      {touched[name] && errors[name] && (
        <FormErrorMessage error={errors[name]} />
      )}
    </>
  );
}

export default FormInputBar;
