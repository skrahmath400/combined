// components/EmployeeOnBoardingForms/FormsEmployee/CategoryInfoForm/CategoryInfoForm.jsx

import React, { forwardRef, useImperativeHandle } from "react";
import { FormikProvider } from "formik";
import styles from "./CategoryInfo.module.css";

// Assets & Widgets
import dividerline from '../../../../../assets/Employee_asserts/Qualification/border.svg';
import Dropdown from "../../../../../widgets/Employee_widgets/Dropdown/Dropdown";
import Inputbox from "../../../../..//widgets/Employee_widgets/Inputbox/InputBox";
import FormValidationAlert from "../../../../../utils/Employee_utils/FormValidationAlert";

// Logic Hook
import { useCategoryInfoFormik } from "../../../../../hooks/Employee_hooks/useCategoryInfoFormik";

const CategoryInfo = forwardRef(({ tempId, onSuccess }, ref) => {

  const {
    formik,
    dropdowns, // These are Category Dropdowns (Dept, Desig, etc.)
    isTeachSelected,
    isNonTeachSelected,

    // 🟢 DATA FROM BASIC INFO (Passed from Hook)
    basicInfo,      // Contains campusId, buildingId
    campusInfo,     // Contains location, campusCode
    buildingInfo,   // Contains deanName, agmName
    empDropdowns    // Contains campuses, buildings lists
  } = useCategoryInfoFormik({
    tempId,
    onSuccess,
  });

  const { values, setFieldValue, handleChange, errors, touched } = formik;
  const { employeeTypes, departments, designations, subjects, orientations } = dropdowns;

  useImperativeHandle(ref, () => ({
    submitForm: () => formik.submitForm(),
  }));

  const getDisplayName = (id, list) => {
    if (!id || !list) return "";
    const item = list.find((x) => Number(x.id) === Number(id));
    return item ? item.name : "";
  };

  // ... (Event Handlers remain the same) ...
  const handleEmpTypeChange = (e) => {
    const name = e.target.value;
    const item = employeeTypes.find((x) => x.name === name);
    setFieldValue("employeeTypeId", item ? item.id : "");
    setFieldValue("departmentId", "");
    setFieldValue("designationId", "");
  };

  const handleDeptChange = (e) => {
    const name = e.target.value;
    const item = departments.find((x) => x.name === name);
    setFieldValue("departmentId", item ? item.id : "");
    setFieldValue("designationId", "");
  };

  const handleDesignationChange = (e) => {
    const name = e.target.value;
    const item = designations.find((x) => x.name === name);
    setFieldValue("designationId", item ? item.id : "");
  };

  const handleSimpleDropdown = (field, list, e) => {
    const name = e.target.value;
    const item = list.find((x) => x.name === name);
    setFieldValue(field, item ? item.id : "");
  };

  return (
    <div className={styles.category_form_container}>
      <FormikProvider value={formik}>
        <FormValidationAlert />

        <form>
          <div className={styles.category_header}>
            <span className={styles.category_title}>Category Info</span>
            <img src={dividerline} alt="divider" className={styles.dividerImage} />
          </div>

          <div className={styles.category_form_grid}>

            <Dropdown
              dropdownname="Employee Type *"
              name="employeeTypeId"
              results={employeeTypes.map((x) => x.name)}
              value={getDisplayName(values.employeeTypeId, employeeTypes)}
              onChange={handleEmpTypeChange}
              error={touched.employeeTypeId && errors.employeeTypeId}
            />

            <Dropdown
              dropdownname="Department *"
              name="departmentId"
              results={departments.map((x) => x.name)}
              value={getDisplayName(values.departmentId, departments)}
              onChange={handleDeptChange}
              disabled={!values.employeeTypeId}
              error={touched.departmentId && errors.departmentId}
            />

            <Dropdown
              dropdownname="Designation *"
              name="designationId"
              results={designations.map((x) => x.name)}
              value={getDisplayName(values.designationId, designations)}
              onChange={handleDesignationChange}
              disabled={!values.departmentId}
              error={touched.designationId && errors.designationId}
            />

            {/* Hide Orientation & Subject ONLY for Non-Teach */}
            {!isNonTeachSelected && (
              <>
                <Dropdown
                  dropdownname="Orientation *"
                  name="orientationId"
                  results={orientations.map((x) => x.name)}
                  value={getDisplayName(values.orientationId, orientations)}
                  onChange={(e) => handleSimpleDropdown("orientationId", orientations, e)}
                  error={touched.orientationId && errors.orientationId}
                />

                <Dropdown
                  dropdownname={isTeachSelected ? "Subject *" : "Subject"}
                  name="subjectId"
                  results={subjects.map((x) => x.name)}
                  value={getDisplayName(values.subjectId, subjects)}
                  onChange={(e) => handleSimpleDropdown("subjectId", subjects, e)}
                  error={touched.subjectId && errors.subjectId}
                />
              </>
            )}

            {/* Agreed Periods visible for BOTH */}
            <Inputbox
              label="Agreed Periods per week *"
              name="agreedPeriodsPerWeek"
              placeholder="Enter Periods"
              value={values.agreedPeriodsPerWeek}
              onChange={handleChange}
              error={touched.agreedPeriodsPerWeek && errors.agreedPeriodsPerWeek}
            />

            {/* 🟢 READ-ONLY SECTION: CAMPUS & BUILDING */}
            {/* We use basicInfo?.campusId because 'values' only holds category data */}

            {/* ROW 1: Campus Info */}
            <Dropdown
              dropdownname="Campus"
              value={getDisplayName(basicInfo?.campusId, empDropdowns?.campuses)}
              results={[]}
              disabled={true}
            />
            <Inputbox
              label="Campus Code"
              value={campusInfo?.campusCode || ""}
              disabled={true}
            />
            <Inputbox
              label="Location"
              value={campusInfo?.location || ""}
              disabled={true}
            />

            {/* ROW 2: Building Info */}
            <Dropdown
              dropdownname="Building"
              value={getDisplayName(basicInfo?.buildingId, empDropdowns?.buildings)}
              results={[]}
              disabled={true}
            />
            <Inputbox
              label="Dean Name"
              value={buildingInfo?.deanName || ""}
              disabled={true}
            />
            <Inputbox
              label="AGM Name"
              value={buildingInfo?.agmName || ""}
              disabled={true}
            />

            {/* --------------------------------------------------------- */}
            {/* EDITABLE CATEGORY FIELDS */}
            {/* --------------------------------------------------------- */}



          </div>
        </form>
      </FormikProvider>
    </div>
  );
});

export default CategoryInfo;