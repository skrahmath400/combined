// import { useFormik } from "formik";
// import { useAuth } from "../../useAuth";
// import * as Yup from "yup";
// import { postQualificationInfo } from "../../queries/Employee_queries/onBoardingForms/postApi/useQualificationQueries";

// const initialQualification = {
//   qualificationId: "",
//   qualificationDegreeId: "",
//   specialization: "",
//   university: "",
//   institute: "",
//   passedOutYear: "",
//   isSubmittedCertificate: false,
//   certificateFiles: [], 
// };

// // 🔴 UPDATED VALIDATION SCHEMA
// const validationSchema = Yup.object().shape({
//   qualifications: Yup.array().of(
//     Yup.object().shape({
//       qualificationId: Yup.string().required("Qualification is required"),
//       qualificationDegreeId: Yup.string().required("Degree is required"),
//       specialization: Yup.string().required("Specialization is required"), // Added
//       university: Yup.string().required("University is required"),
//       institute: Yup.string().required("Institute Name is required"),
//       passedOutYear: Yup.string()
//         .matches(/^[0-9]{4}$/, "Enter valid year (YYYY)") // Validates 4 digit year
//         .required("Pass out Year is required"),
//     })
//   ),
// });

// export const useQualificationFormik = ({ tempId, onSuccess }) => {
//   const { user } = useAuth();
//   const hrEmployeeId = user?.employeeId || 5109;

//   const formik = useFormik({
//     initialValues: {
//       qualifications: [initialQualification],
//     },
//     validationSchema, // Connected
//     validateOnBlur: true,
//     validateOnChange: true,
//     onSubmit: async (values) => {
//       if (!tempId) {
//         alert("Temporary ID is missing.");
//         return;
//       }

//       console.log("🚀 Submitting Qualification Info...", values);

//       const formattedQualifications = values.qualifications.map((q) => {
//         const files = q.certificateFiles || [];
//         const filePaths = files.map(f => f.url).filter(Boolean);
//         const certificateFileString = filePaths.join(",");

//         return {
//           qualificationId: Number(q.qualificationId) || 0,
//           qualificationDegreeId: Number(q.qualificationDegreeId) || 0,
//           specialization: q.specialization || "",
//           university: q.university || "",
//           institute: q.institute || "",
//           passedOutYear: Number(q.passedOutYear) || 0,
//           certificateFile: certificateFileString, 
//         };
//       });

//       const apiPayload = {
//         qualifications: formattedQualifications,
//         createdBy: hrEmployeeId,
//         updatedBy: hrEmployeeId,
//       };

//       try {
//         const response = await postQualificationInfo(tempId, apiPayload);
//         console.log("✅ Qualification Info Saved:", response);
//         if (onSuccess) onSuccess();
//       } catch (error) {
//         console.error("❌ Failed to save qualification info:", error);
//       }
//     },
//   });

//   return {
//     formik,
//     values: formik.values,
//     initialQualification,
//   };
// };

import { useEffect, useMemo } from "react";
import { useFormik } from "formik";
import { useAuth } from "../../useAuth";
import * as Yup from "yup";
import {
  postQualificationInfo,
  useBasicInfo,
  useQualificationsList
} from "../../queries/Employee_queries/onBoardingForms/postApi/useQualificationQueries";

/* -------------------- UTIL -------------------- */
const toTitleCase = (value = "") =>
  value
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

/* -------------------- INITIAL VALUES -------------------- */
const initialQualification = {
  qualificationId: "",
  qualificationDegreeId: "",
  specialization: "",
  university: "",
  institute: "",
  passedOutYear: "",
  isSubmittedCertificate: false,
  certificateFiles: [],
};

/* -------------------- HOOK -------------------- */
export const useQualificationFormik = ({ tempId, onSuccess }) => {
  const { user } = useAuth();
  const hrEmployeeId = user?.employeeId || 5109;

  // 1. Fetch Basic Info & Qualification List
  const { data: basicInfo } = useBasicInfo(tempId);
  const { data: qualList = [] } = useQualificationsList();

  // 2. Dynamic Validation Schema
  const validationSchema = useMemo(() => {
    return Yup.object().shape({
      qualifications: Yup.array()
        .of(
          Yup.object().shape({
            qualificationId: Yup.string().required("Qualification is required"),
            qualificationDegreeId: Yup.string().required("Degree is required"),
            specialization: Yup.string().required("Specialization is required"),
            university: Yup.string().required("University is required"),
            institute: Yup.string().required("Institute Name is required"),
            passedOutYear: Yup.string()
              .matches(/^[0-9]{4}$/, "Enter valid year (YYYY)")
              .required("Pass out Year is required"),
          })
        )
        // 🔴 CUSTOM VALIDATION LOGIC
        .test("validate-hierarchy", "Educational Hierarchy Check", function (qualifications) {
          if (!qualifications || !basicInfo?.qualificationId) return true;

          const highestQualId = Number(basicInfo.qualificationId);
          const highestQualName = qualList.find(q => q.id === highestQualId)?.name || "";

          // Use string matching to identify levels (adjust keywords if DB differs)
          const isDegree = /Degree|Graduate|B\.Tech|M\.Tech|MBA|MCA|B\.Sc|M\.Sc|Doctorate|PhD/i.test(highestQualName);
          const isInterOrDiploma = /Intermediate|Diploma|12th/i.test(highestQualName);

          // Get added qualification names
          const addedQualIds = qualifications.map(q => Number(q.qualificationId));
          const addedQualNames = addedQualIds.map(id => qualList.find(q => q.id === id)?.name || "");

          const hasSSC = addedQualNames.some(name => /SSC|10th|Matriculation/i.test(name));
          const hasInterOrDiploma = addedQualNames.some(name => /Intermediate|Diploma|12th/i.test(name));

          // RULE 1: If Highest is Degree+, require SSC AND (Inter OR Diploma)
          if (isDegree) {
            if (!hasSSC) {
              return this.createError({ message: "As a Graduate, SSC details are mandatory." });
            }
            if (!hasInterOrDiploma) {
              return this.createError({ message: "As a Graduate, Intermediate or Diploma details are mandatory." });
            }
          }

          // RULE 2: If Highest is Inter/Diploma, require SSC
          if (isInterOrDiploma) {
            if (!hasSSC) {
              return this.createError({ message: "SSC details are mandatory." });
            }
          }

          return true;
        }),
    });
  }, [basicInfo, qualList]);

  const formik = useFormik({
    initialValues: {
      qualifications: [initialQualification],
    },
    validationSchema,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: async (values) => {
      if (!tempId) {
        alert("Temporary ID is missing.");
        return;
      }

      console.log("🚀 Submitting Qualification Info...", values);

      const formattedQualifications = values.qualifications.map((q) => {
        const files = q.certificateFiles || [];
        const filePaths = files.map(f => f.url).filter(Boolean);
        const certificateFileString = filePaths.join(",");

        return {
          qualificationId: Number(q.qualificationId) || 0,
          qualificationDegreeId: Number(q.qualificationDegreeId) || 0,
          specialization: toTitleCase(q.specialization),
          university: toTitleCase(q.university),
          institute: toTitleCase(q.institute),
          passedOutYear: Number(q.passedOutYear) || 0,
          certificateFile: certificateFileString,
        };
      });

      const apiPayload = {
        qualifications: formattedQualifications,
        createdBy: hrEmployeeId,
        updatedBy: hrEmployeeId,
      };

      try {
        const response = await postQualificationInfo(tempId, apiPayload);
        console.log("✅ Qualification Info Saved:", response);
        if (onSuccess) onSuccess();
      } catch (error) {
        console.error("❌ Failed to save qualification info:", error);
      }
    },
  });

  // 3. Auto-populate Highest Qualification on Mount (if empty)
  useEffect(() => {
    if (basicInfo?.qualificationId && formik.values.qualifications.length === 1) {
      const firstRow = formik.values.qualifications[0];
      // Only populate if the first row is completely empty (no ID selected)
      if (!firstRow.qualificationId) {
        formik.setFieldValue("qualifications.0.qualificationId", basicInfo.qualificationId);
      }
    }
  }, [basicInfo, formik.setFieldValue]); // Intentionally omitting formik.values to run only when basicInfo loads or creation

  return { formik, values: formik.values, initialQualification };
};
