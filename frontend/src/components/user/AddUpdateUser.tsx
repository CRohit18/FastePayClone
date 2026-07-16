import { ErrorMessage, Field, Form, Formik } from "formik";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Select from "react-select";
import {
  budgetOptions,
  getUserValidationSchema,
  projectOptions,
  type UserFormValues,
} from "../../pages/user/types";

type AddUpdateUserProps = {
  mode: "create" | "edit";
  initialValues: UserFormValues;
  onSubmit: (values: UserFormValues, resetForm: () => void) => void;
  onCancel: () => void;
};

const AddUpdateUser = ({
  mode,
  initialValues,
  onSubmit,
  onCancel,
}: AddUpdateUserProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showSecurePin, setShowSecurePin] = useState(false);

  const projectSelectOptions = projectOptions.map((value) => ({
    label: value,
    value,
  }));

  const budgetSelectOptions = budgetOptions.map((value) => ({
    label: value,
    value,
  }));

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={getUserValidationSchema(mode)}
      onSubmit={(values, { resetForm }) => {
        onSubmit(values, resetForm);
      }}
    >
      {({ values, setFieldValue, resetForm }) => (
        <Form>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">
                Full Name <span className="text-danger">*</span>
              </label>
              <Field
                name="fullName"
                className="form-control"
                placeholder="Enter full name"
              />
              <div className="form-text text-danger">
                <ErrorMessage name="fullName" />
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">
                Email <span className="text-danger">*</span>
              </label>
              <Field
                name="email"
                type="email"
                className="form-control"
                placeholder="Enter email"
              />
              <div className="form-text text-danger">
                <ErrorMessage name="email" />
              </div>
            </div>
          </div>

          <div className="row g-3 mt-1">
            <div className="col-md-6">
              <label className="form-label">
                Mobile <span className="text-danger">*</span>
              </label>
              <Field
                name="mobile"
                className="form-control"
                placeholder="Enter mobile number"
              />
              <div className="form-text text-danger">
                <ErrorMessage name="mobile" />
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">
                Password{" "}
                {mode === "create" ? (
                  <span className="text-danger">*</span>
                ) : (
                  <span className="text-muted small">Optional on update</span>
                )}
              </label>
              <div className="position-relative">
                <Field
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control pe-5"
                  placeholder={
                    mode === "create"
                      ? "Enter password"
                      : "Leave blank to keep existing password"
                  }
                />
                <button
                  type="button"
                  className="btn btn-link position-absolute top-50 end-0 translate-middle-y me-2 p-0"
                  onClick={() => setShowPassword((prev) => !prev)}
                  tabIndex={-1}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <div className="form-text text-danger">
                <ErrorMessage name="password" />
              </div>
            </div>
          </div>

          <div className="row g-3 mt-1">
            <div className="col-md-6">
              <label className="form-label">
                Secure Pin{" "}
                {mode === "create" ? (
                  <span className="text-danger">*</span>
                ) : (
                  <span className="text-muted small">Optional on update</span>
                )}
              </label>
              <div className="position-relative">
                <Field
                  name="securePin"
                  type={showSecurePin ? "text" : "password"}
                  className="form-control pe-5"
                  placeholder={
                    mode === "create"
                      ? "Enter secure pin"
                      : "Leave blank to keep existing pin"
                  }
                />
                <button
                  type="button"
                  className="btn btn-link position-absolute top-50 end-0 translate-middle-y me-2 p-0"
                  onClick={() => setShowSecurePin((prev) => !prev)}
                  tabIndex={-1}
                >
                  {showSecurePin ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <div className="form-text text-danger">
                <ErrorMessage name="securePin" />
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">
                Project <span className="text-danger">*</span>
              </label>
              <Select
                isMulti
                className="basic-multi-select"
                classNamePrefix="select"
                options={projectSelectOptions}
                value={values.projects.map((project) => ({
                  label: project,
                  value: project,
                }))}
                onChange={(selected) => {
                  setFieldValue(
                    "projects",
                    selected ? selected.map((option) => option.value) : [],
                  );
                }}
              />
              <div className="form-text text-danger">
                <ErrorMessage name="projects" />
              </div>
            </div>
          </div>

          <div className="row g-3 mt-1">
            <div className="col-md-12">
              <label className="form-label">
                Budget <span className="text-danger">*</span>
              </label>
              <Select
                isMulti
                className="basic-multi-select"
                classNamePrefix="select"
                options={budgetSelectOptions}
                value={values.budget.map((budget) => ({
                  label: budget,
                  value: budget,
                }))}
                onChange={(selected) => {
                  setFieldValue(
                    "budget",
                    selected ? selected.map((option) => option.value) : [],
                  );
                }}
              />
              <div className="form-text text-danger">
                <ErrorMessage name="budget" />
              </div>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 justify-content-end mt-4">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => {
                resetForm();
                onCancel();
              }}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {mode === "create" ? "Create User" : "Update User"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AddUpdateUser;
