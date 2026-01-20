// import React, { useEffect } from "react";
// import styles from "./PreviousEmpUpdate.module.css";
// import InputBox from "../../../../widgets/Employee_widgets/Inputbox/InputBox";
// import { FieldArray, FormikProvider } from "formik";
// import { usePreviousEmployerFormik } from "../../../../hooks/Employee_hooks/usePreviousEmployerFormik";
// import { usePreviousEmpDetails } from "../../../../queries/Employee_queries/do/getpapis/usePreviousEmpQuery";
// import AddFieldWidget from "../../../../widgets/Employee_widgets/AddFieldWidget/AddFieldWidget";
// // You can reuse the same divider, etc. if needed
// // import dividerline from '...';

// const PreviousEmpUpdate = ({ tempId, prevEmpId, onSuccess }) => {
//   // 1. Fetch all previous employers (to find the one to edit)
//   const { data: allEmployers } = usePreviousEmpDetails(tempId);

//   // 2. Use the same powerful formik hook (great decision!)
//   const { formik, initialEmployer } = usePreviousEmployerFormik({
//     tempId,
//     onSuccess,
//     // Optional: you can pass mode: 'edit' if your hook supports different validation
//   });

//   const { values, setFieldValue, submitForm } = formik;

//   // 3. Pre-fill: when data arrives, inject the selected employer at index 0
//   useEffect(() => {
//     if (allEmployers && prevEmpId) {
//       const selectedEmp = allEmployers.find(
//         (e) => (e.prevEmpId || e.id) === prevEmpId
//       );

//       if (selectedEmp) {
//         const prefilledEmployer = {
//           companyName: selectedEmp.companyName || "",
//           designation: selectedEmp.designation || "",
//           fromDate: selectedEmp.fromDate ? selectedEmp.fromDate.split("T")[0] : "",
//           toDate: selectedEmp.toDate ? selectedEmp.toDate.split("T")[0] : "",
//           leavingReason: selectedEmp.leavingReason || "",
//           companyAddressLine1: selectedEmp.companyAddress || "",
//           companyAddressLine2: selectedEmp.companyAddressLine2 || "",
//           companyAddressLine3: selectedEmp.companyAddressLine3 || "",
//           natureOfDuties: selectedEmp.natureOfDuties || "",
//           grossSalaryPerMonth: selectedEmp.grossSalaryPerMonth || "",
//           ctc: selectedEmp.ctc || "",
//           documents: selectedEmp.documents || {}, // if your backend sends documents
//           // prevEmpId: selectedEmp.prevEmpId || selectedEmp.id,   ← optional, useful for update
//         };

//         // Start with the selected one + allow adding more
//         setFieldValue("previousEmployers", [prefilledEmployer]);
//       }
//     }
//   }, [allEmployers, prevEmpId, setFieldValue]);

//   return (
//     <FormikProvider value={formik}>
//       <div className={styles.container}>
//         <div className={styles.block}>
//           <FieldArray name="previousEmployers">
//             {({ push, remove, replace }) => (
//               <>
//                 {values.previousEmployers.map((item, index) => (
//                   <AddFieldWidget
//                     key={index}
//                     index={index}
//                     title={`Previous Employer ${index + 1}`}
//                     enableFieldset={true}
//                     showSimpleTitle={false}
//                     onRemove={() => remove(index)}
//                     onClear={() => replace(index, initialEmployer)}
//                   >
//                     <div className={styles.form_grid}>
//                       <InputBox
//                         label="Company Name *"
//                         name={`previousEmployers.${index}.companyName`}
//                         value={item.companyName || ""}
//                         onChange={formik.handleChange}
//                         error={
//                           formik.touched.previousEmployers?.[index]?.companyName &&
//                           formik.errors.previousEmployers?.[index]?.companyName
//                         }
//                       />

//                       <InputBox
//                         label="Designation *"
//                         name={`previousEmployers.${index}.designation`}
//                         value={item.designation || ""}
//                         onChange={formik.handleChange}
//                         error={
//                           formik.touched.previousEmployers?.[index]?.designation &&
//                           formik.errors.previousEmployers?.[index]?.designation
//                         }
//                       />

//                       <InputBox
//                         type="date"
//                         label="From Date *"
//                         name={`previousEmployers.${index}.fromDate`}
//                         value={item.fromDate || ""}
//                         onChange={formik.handleChange}
//                       />

//                       <InputBox
//                         type="date"
//                         label="To Date *"
//                         name={`previousEmployers.${index}.toDate`}
//                         value={item.toDate || ""}
//                         onChange={formik.handleChange}
//                       />

//                       <InputBox
//                         label="Leaving Reason *"
//                         name={`previousEmployers.${index}.leavingReason`}
//                         value={item.leavingReason || ""}
//                         onChange={formik.handleChange}
//                       />

//                       <InputBox
//                         label="Address Line 1 *"
//                         name={`previousEmployers.${index}.companyAddressLine1`}
//                         value={item.companyAddressLine1 || ""}
//                         onChange={formik.handleChange}
//                       />

//                       <InputBox
//                         label="Nature of Duties *"
//                         name={`previousEmployers.${index}.natureOfDuties`}
//                         value={item.natureOfDuties || ""}
//                         onChange={formik.handleChange}
//                       />

//                       <InputBox
//                         label="Gross Salary (Monthly) *"
//                         type="number"
//                         name={`previousEmployers.${index}.grossSalaryPerMonth`}
//                         value={item.grossSalaryPerMonth || ""}
//                         onChange={formik.handleChange}
//                       />

//                       <InputBox
//                         label="CTC *"
//                         type="number"
//                         name={`previousEmployers.${index}.ctc`}
//                         value={item.ctc || ""}
//                         onChange={formik.handleChange}
//                       />
//                     </div>

//                     {/* Optional: Upload button (you can reuse same logic as main form) */}
//                     <div className={styles.upload_row}>
//                       <button type="button" className={styles.upload_btn}>
//                         Upload Documents
//                       </button>
//                     </div>
//                   </AddFieldWidget>
//                 ))}

//                 {/* Add more employer button */}
//                 <div style={{ marginTop: "16px", textAlign: "center" }}>
//                   <button
//                     type="button"
//                     className={styles.addButton}
//                     onClick={() => push(initialEmployer)}
//                   >
//                     + Add Employer
//                   </button>
//                 </div>
//               </>
//             )}
//           </FieldArray>
//         </div>
//       </div>
//     </FormikProvider>
//   );
// };

// export default PreviousEmpUpdate;

import React, { useEffect, useState } from "react";
import styles from "./PreviousEmpUpdate.module.css";
import InputBox from "../../../../widgets/Employee_widgets/Inputbox/InputBox";
import { FieldArray, FormikProvider } from "formik";
import { usePreviousEmployerFormik } from "../../../../hooks/Employee_hooks/usePreviousEmployerFormik";
import { usePreviousEmpDetails } from "../../../../queries/Employee_queries/do/getpapis/usePreviousEmpQuery";
import AddFieldWidget from "../../../../widgets/Employee_widgets/AddFieldWidget/AddFieldWidget";
import DocumentUploadModal from "../../EmployeeOnBoardingForms/FormsEmployee/PreviousEmployeeInfo/DocumentUploadModal"

const PreviousEmpUpdate = ({ tempId, prevEmpId, onSuccess }) => {
  /* ---------------- STATE ---------------- */
  const [openModalIndex, setOpenModalIndex] = useState(null);

  /* ---------------- FETCH DATA ---------------- */
  const { data: allEmployers = [] } = usePreviousEmpDetails(tempId);

  /* ---------------- FORMIK ---------------- */
  const { formik, initialEmployer } = usePreviousEmployerFormik({
    tempId,
    onSuccess
  });

  const { values, setFieldValue } = formik;

  /* ---------------- PREFILL EMPLOYER 1 ---------------- */
  useEffect(() => {
    if (allEmployers.length && prevEmpId) {
      const selectedEmp = allEmployers.find(
        (e) => (e.prevEmpId || e.id) === prevEmpId
      );

      if (selectedEmp) {
        setFieldValue("previousEmployers", [
          {
            companyName: selectedEmp.companyName || "",
            designation: selectedEmp.designation || "",
            fromDate: selectedEmp.fromDate
              ? selectedEmp.fromDate.split("T")[0]
              : "",
            toDate: selectedEmp.toDate
              ? selectedEmp.toDate.split("T")[0]
              : "",
            leavingReason: selectedEmp.leavingReason || "",
            companyAddressLine1: selectedEmp.companyAddressLine1 || "",
            companyAddressLine2: selectedEmp.companyAddressLine2 || "",
            companyAddressLine3: selectedEmp.companyAddressLine3 || "",
            natureOfDuties: selectedEmp.natureOfDuties || "",
            grossSalaryPerMonth: selectedEmp.grossSalaryPerMonth || "",
            ctc: selectedEmp.ctc || "",
            documents: selectedEmp.documents || {}
          }
        ]);
      }
    }
  }, [allEmployers, prevEmpId, setFieldValue]);

  /* ---------------- DOCUMENT HANDLER ---------------- */
  const handleDocumentsChange = (index, newDocuments) => {
    setFieldValue(`previousEmployers.${index}.documents`, newDocuments);
  };

  return (
    <FormikProvider value={formik}>
      <div className={styles.container}>
        <FieldArray name="previousEmployers">
          {({ push, remove, replace }) => (
            <>
              {values.previousEmployers.map((item, index) => (
                <AddFieldWidget
                  key={index}
                  index={index}
                  title={`Previous Employer ${index + 1}`}
                  enableFieldset
                  showSimpleTitle={false}
                  onRemove={index === 0 ? undefined : () => remove(index)}
                  onClear={index === 0 ? undefined : () => replace(index, initialEmployer)}
                >
                  <div className={styles.form_grid}>
                    <InputBox
                      label="Company Name *"
                      name={`previousEmployers.${index}.companyName`}
                      value={item.companyName}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      label="Designation *"
                      name={`previousEmployers.${index}.designation`}
                      value={item.designation}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      type="date"
                      label="From Date *"
                      name={`previousEmployers.${index}.fromDate`}
                      value={item.fromDate}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      type="date"
                      label="To Date *"
                      name={`previousEmployers.${index}.toDate`}
                      value={item.toDate}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      label="Leaving Reason *"
                      name={`previousEmployers.${index}.leavingReason`}
                      value={item.leavingReason}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      label="Address Line 1 *"
                      name={`previousEmployers.${index}.companyAddressLine1`}
                      value={item.companyAddressLine1}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      label="Nature of Duties *"
                      name={`previousEmployers.${index}.natureOfDuties`}
                      value={item.natureOfDuties}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      label="Gross Salary (Monthly) *"
                      type="number"
                      name={`previousEmployers.${index}.grossSalaryPerMonth`}
                      value={item.grossSalaryPerMonth}
                      onChange={formik.handleChange}
                    />

                    <InputBox
                      label="CTC *"
                      type="number"
                      name={`previousEmployers.${index}.ctc`}
                      value={item.ctc}
                      onChange={formik.handleChange}
                    />
                  </div>

                  {/* Upload Documents */}
                  <div className={styles.upload_row}>
                    <button
                      type="button"
                      className={styles.upload_btn}
                      onClick={() => setOpenModalIndex(index)}
                    >
                      Upload Documents
                    </button>
                  </div>
                </AddFieldWidget>
              ))}

              {/* ADD EMPLOYER */}
              <div className={styles.addButtonContainer}>
                <button
                  type="button"
                  className={styles.addButton}
                  onClick={() => push({ ...initialEmployer, documents: {} })}
                >
                  + Add Employer
                </button>
              </div>
            </>
          )}
        </FieldArray>

        {/* DOCUMENT MODALS */}
        {values.previousEmployers.map((item, index) => (
  <DocumentUploadModal
    key={index}
    isOpen={openModalIndex === index}
    onClose={() => setOpenModalIndex(null)}
    companyName={item.companyName || `Employer ${index + 1}`}
    documents={item.documents || {}}
    onDocumentsChange={(docs) =>
      handleDocumentsChange(index, docs)
    }
  />
))}

      </div>
    </FormikProvider>
  );
};

export default PreviousEmpUpdate;
