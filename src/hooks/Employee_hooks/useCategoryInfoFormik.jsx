import { useFormik } from "formik";
import { useEffect, useMemo } from "react";
import * as Yup from "yup";
import { useAuth } from "../../useAuth"; // Verify this path matches your project structure

// API Hooks
import {
  postCategoryInfo,
  useEmployeeTypes,
  useDepartmentsByType,
  useDesignationsByDept,
  useSubjects,
  useOrientations
} from "../../queries/Employee_queries/onBoardingForms/postApi/useCategoryQueries";

import { useCategoryInfo } from "../../queries/Employee_queries/do/getpapis/useCategoryInfo";

// 🔴 Import Basic Info Query (to get CampusID/BuildingID)
// Ensure this path points to where you defined the GET Basic Info hook
import { useBasicInfo } from "../../queries/Employee_queries/onBoardingForms/postApi/useQualificationQueries";

import { useEmployeeFormQueries } from "../../queries/Employee_queries/onBoardingForms/dropDownApi/useEmployeeFormData";

const initialValues = {
  employeeTypeId: "",
  departmentId: "",
  designationId: "",
  subjectId: "",
  orientationId: "",
  agreedPeriodsPerWeek: "",
};

export const useCategoryInfoFormik = ({ tempId, existingData, onSuccess }) => {
  const { user } = useAuth();
  const hrEmployeeId = user?.employeeId || 5109;

  // 1. Dropdowns Data
  const { data: employeeTypes = [] } = useEmployeeTypes();
  const { data: subjects = [] } = useSubjects();
  const { data: orientations = [] } = useOrientations();

  // 2. Identify IDs dynamically for Validation
  const { teachTypeId, nonTeachTypeId } = useMemo(() => {
    const lower = (name) => String(name).toLowerCase();
    const teach = employeeTypes.find(t => lower(t.name).includes("teach") && !lower(t.name).includes("non"));
    const nonTeach = employeeTypes.find(t => lower(t.name).includes("non"));

    return {
      teachTypeId: teach ? String(teach.id) : null,
      nonTeachTypeId: nonTeach ? String(nonTeach.id) : null
    };
  }, [employeeTypes]);

  // 3. Dynamic Validation Schema
  const validationSchema = useMemo(() => {
    return Yup.object().shape({
      employeeTypeId: Yup.string().required("Employee Type is required"),
      departmentId: Yup.string().required("Department is required"),
      designationId: Yup.string().required("Designation is required"),

      // CONDITIONAL: Orientation hidden/optional for Non-Teach
      orientationId: Yup.string().when("employeeTypeId", {
        is: (val) => val && String(val) === nonTeachTypeId,
        then: () => Yup.string().nullable().notRequired(),
        otherwise: () => Yup.string().required("Orientation is required"),
      }),

      // CONDITIONAL: Subject hidden/optional for Non-Teach
      subjectId: Yup.string().when("employeeTypeId", {
        is: (val) => val && String(val) === teachTypeId,
        then: () => Yup.string().required("Subject is required"),
        otherwise: () => Yup.string().nullable(),
      }),

      // MANDATORY for everyone
      agreedPeriodsPerWeek: Yup.number()
        .typeError("Must be a number")
        .required("Agreed Periods are required"),
    });
  }, [teachTypeId, nonTeachTypeId]);

  // 4. Formik Setup
  const formik = useFormik({
    initialValues,
    validationSchema,
    validateOnBlur: true,
    validateOnChange: true,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (!tempId) { alert("Temporary ID is missing."); return; }

      const payload = {
        employeeTypeId: Number(values.employeeTypeId) || 0,
        departmentId: Number(values.departmentId) || 0,
        designationId: Number(values.designationId) || 0,
        subjectId: Number(values.subjectId) || 0,
        orientationId: Number(values.orientationId) || 0,
        agreedPeriodsPerWeek: Number(values.agreedPeriodsPerWeek) || 0,
        createdBy: hrEmployeeId,
        updatedBy: hrEmployeeId,
      };

      try {
        await postCategoryInfo(tempId, payload);
        if (onSuccess) onSuccess();
      } catch (error) {
        console.error("❌ Failed to save category info:", error);
      }
    },
  });

  const { values, setValues, setFieldValue } = formik;

  // 5. Cascading Dropdowns (Dependent on Form Selection)
  const { data: departments = [] } = useDepartmentsByType(values?.employeeTypeId);
  const { data: designations = [] } = useDesignationsByDept(values?.departmentId);

  // 6. Fetch Existing Category Data (Edit Mode)
  const { data: fetchedData = [] } = useCategoryInfo(existingData ? null : tempId);
  const activeData = existingData || (fetchedData.length > 0 ? fetchedData[0] : null);

  // 7. 🟢 FETCH BASIC INFO & DETAILS (For Read-Only Display)
  // We fetch basic info first to get the campusId/buildingId associated with this TempID
  const { data: basicInfo } = useBasicInfo(tempId);

  console.log("🐛 [DEBUG] useCategoryInfoFormik - basicInfo:", basicInfo);
  console.log("🐛 [DEBUG] useCategoryInfoFormik - campusId:", basicInfo?.campusId);

  // Then we use those IDs to get the readable names (Dean name, Location, etc.)
  const { campusInfo, buildingInfo, dropdowns: empDropdowns } = useEmployeeFormQueries(
    basicInfo?.campusId,
    basicInfo?.buildingId
  );

  // 8. Auto-populate Form with Existing Category Data
  useEffect(() => {
    if (activeData && employeeTypes.length > 0) {
      const findId = (name, list) => list?.find(item => item.name?.toLowerCase() === String(name).toLowerCase())?.id || "";

      setValues({
        ...initialValues,
        employeeTypeId: findId(activeData.employeeType || activeData.empType, employeeTypes),
        subjectId: findId(activeData.subject || activeData.subjectName, subjects),
        orientationId: findId(activeData.orientation || activeData.programName, orientations),
        agreedPeriodsPerWeek: activeData.agreedPeriodsPerWeek || activeData.agreedPeriods || "",
        // We set these to empty initially; the next useEffect handles the dependent dropdown matching
        departmentId: "",
        designationId: ""
      });
    }
  }, [activeData, employeeTypes, subjects, orientations, setValues]);

  // 9. Handle Dependent Fields (Dept/Designation) population after options load
  useEffect(() => {
    if (activeData) {
      const deptName = activeData.department || activeData.departmentName;
      const desigName = activeData.designation || activeData.designationName;

      if (departments.length > 0 && !values.departmentId && deptName) {
        const found = departments.find(d => d.name?.toLowerCase() === deptName.toLowerCase());
        if (found) setFieldValue("departmentId", found.id);
      }

      if (designations.length > 0 && !values.designationId && desigName) {
        const found = designations.find(d => d.name?.toLowerCase() === desigName.toLowerCase());
        if (found) setFieldValue("designationId", found.id);
      }
    }
  }, [activeData, departments, designations, values.departmentId, values.designationId, setFieldValue]);

  return {
    formik,
    values,
    setFieldValue,
    submitForm: formik.submitForm,
    dropdowns: {
      employeeTypes,
      departments,
      designations,
      subjects,
      orientations,
    },
    // Exposed Data for Display
    basicInfo,
    campusInfo,
    buildingInfo,
    empDropdowns,
    isTeachSelected: String(values.employeeTypeId) === teachTypeId,
    isNonTeachSelected: String(values.employeeTypeId) === nonTeachTypeId
  };
};