import React, { useEffect, useRef } from "react";
import styles from "./QualificationUpdate.module.css";
import Dropdown from "../../../../widgets/Employee_widgets/Dropdown/Dropdown";
import InputBox from "../../../../widgets/Employee_widgets/Inputbox/InputBox";
import { useQualificationFormik } from "../../../../hooks/Employee_hooks/useQualificationFormik";
import {
  useQualificationDetails,
  useQualificationsList,
  useDegreesByQualId
} from "../../../../queries/Employee_queries/onBoardingForms/postApi/useQualificationQueries";
import AddFieldWidget from "../../../../widgets/Employee_widgets/AddFieldWidget/AddFieldWidget";

/* ---------------- ROW ---------------- */
const QualificationRow = ({
  item,
  index,
  formik,
  qualList
}) => {
  const fileRef = useRef(null);
  const { setFieldValue, handleChange } = formik;
  const { data: degreeList = [] } = useDegreesByQualId(item.qualificationId);

  const handleDropdownChange = (field, list, e) => {
    const selectedName = e.target.value;
    const selectedObj = list.find(opt => opt.name === selectedName);
    setFieldValue(`qualifications.${index}.${field}`, selectedObj?.id || "");

    if (field === "qualificationId") {
      setFieldValue(`qualifications.${index}.qualificationDegreeId`, "");
    }
  };

  const getName = (id, list) =>
    list.find(x => Number(x.id) === Number(id))?.name || "";

  /* FILE HANDLERS */
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFieldValue(`qualifications.${index}.certificate`, file);
    }
  };

  const removeFile = () => {
    setFieldValue(`qualifications.${index}.certificate`, null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <>
      <div className={styles.form_grid}>
        <Dropdown
          dropdownname="Qualification"
          results={qualList.map(q => q.name)}
          value={getName(item.qualificationId, qualList)}
          onChange={e =>
            handleDropdownChange("qualificationId", qualList, e)
          }
        />

        <Dropdown
          dropdownname="Degree"
          results={degreeList.map(d => d.name)}
          value={getName(item.qualificationDegreeId, degreeList)}
          onChange={e =>
            handleDropdownChange("qualificationDegreeId", degreeList, e)
          }
          disabled={!item.qualificationId}
        />

        <InputBox
          label="Specialization"
          name={`qualifications.${index}.specialization`}
          value={item.specialization}
          onChange={handleChange}
        />

        <InputBox
          label="University"
          name={`qualifications.${index}.university`}
          value={item.university}
          onChange={handleChange}
        />

        <InputBox
          label="Institute"
          name={`qualifications.${index}.institute`}
          value={item.institute}
          onChange={handleChange}
        />

        <InputBox
          label="Passed Out Year"
          type="number"
          name={`qualifications.${index}.passedOutYear`}
          value={item.passedOutYear}
          onChange={handleChange}
        />
      </div>

      {/* FILE UPLOAD */}
      <div className={styles.upload_row}>
        <input
          ref={fileRef}
          type="file"
          hidden
          onChange={handleFileChange}
        />

        {!item.certificate ? (
          <button
            type="button"
            className={styles.upload_btn}
            onClick={() => fileRef.current.click()}
          >
            Upload Certificate
          </button>
        ) : (
          <div className={styles.file_preview}>
            <span>{item.certificate.name}</span>
            <button
              type="button"
              className={styles.remove_btn}
              onClick={removeFile}
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </>
  );
};

/* ---------------- MAIN ---------------- */
const QualificationUpdate = ({ tempId, onSuccess }) => {
  const { formik, initialQualification } = useQualificationFormik({
    tempId,
    onSuccess
  });

  const { values, setFieldValue } = formik;
  const { data: savedData } = useQualificationDetails(tempId);
  const { data: qualList = [] } = useQualificationsList();

  useEffect(() => {
    if (savedData) {
      const list = Array.isArray(savedData)
        ? savedData
        : savedData.qualifications || [];

      if (list.length) {
        setFieldValue(
          "qualifications",
          list.map(q => ({
            qualificationId: q.qualificationId || "",
            qualificationDegreeId: q.qualificationDegreeId || "",
            specialization: q.specialization || "",
            university: q.university || "",
            institute: q.institute || "",
            passedOutYear: q.passedOutYear || "",
            certificate: null
          }))
        );
      }
    }
  }, [savedData, setFieldValue]);

  return (
    <div className={styles.container}>
      {values.qualifications.map((item, index) => (
        <AddFieldWidget
          key={index}
          index={index}
          title={`Qualification ${index + 1}`}
          enableFieldset
          showSimpleTitle={false}
          onRemove={
            index === 0
              ? undefined
              : () =>
                  setFieldValue(
                    "qualifications",
                    values.qualifications.filter((_, i) => i !== index)
                  )
          }
          onClear={
            index === 0
              ? undefined
              : () =>
                  setFieldValue(
                    `qualifications.${index}`,
                    { ...initialQualification, certificate: null }
                  )
          }
        >
          <QualificationRow
            item={item}
            index={index}
            formik={formik}
            qualList={qualList}
          />
        </AddFieldWidget>
      ))}

      <div className={styles.addButtonContainer}>
        <button
          type="button"
          className={styles.addButton}
          onClick={() =>
            setFieldValue("qualifications", [
              ...values.qualifications,
              { ...initialQualification, certificate: null }
            ])
          }
        >
          + Add Qualification
        </button>
      </div>
    </div>
  );
};

export default QualificationUpdate;
