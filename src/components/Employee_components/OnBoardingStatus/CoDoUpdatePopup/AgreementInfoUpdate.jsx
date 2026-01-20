import React, { useEffect } from "react";
import styles from "./AgreementInfoUpdate.module.css";
import Dropdown from '../../../../widgets/Employee_widgets/Dropdown/Dropdown';
import InputBox from '../../../../widgets/Employee_widgets/Inputbox/InputBox';
import AddFieldWidget from "../../../../widgets/Employee_widgets/AddFieldWidget/AddFieldWidget";
import { useAgreementInfoFormik } from "../../../../hooks/Employee_hooks/useAgreementInfoFormik";
import { useActiveOrganizations } from "../../../../queries/Employee_queries/onBoardingForms/postApi/useAgreementQueries";
import dividerline from "../../../../assets/Employee_asserts/EmployeeOnBoarding/dividerline.svg";
/* ✅ NO-OP FUNCTION (prevents runtime crash) */
const noop = () => {};

const AgreementInfoUpdate = ({ activeId, onSaveRef, onSuccess }) => {

  const {
    values,
    setFieldValue,
    handleChange,
    submitForm,
    initialCheque
  } = useAgreementInfoFormik({
    tempId: activeId,
    onSuccess
  });

  const { data: organizations = [] } = useActiveOrganizations();

  useEffect(() => {
    if (onSaveRef) onSaveRef.current = submitForm;
  }, [submitForm, onSaveRef]);

  /* ---------------- HELPERS ---------------- */

  const addCheque = () => {
    setFieldValue("chequeDetails", [
      ...values.chequeDetails,
      { ...initialCheque }
    ]);
  };

  const removeCheque = (index) => {
    const updated = values.chequeDetails.filter((_, i) => i !== index);
    setFieldValue("chequeDetails", updated);
  };

  const clearCheque = (index) => {
    const updated = [...values.chequeDetails];
    updated[index] = { ...initialCheque };
    setFieldValue("chequeDetails", updated);
  };

  const handleChequeChange = (index, field, value) => {
    const updated = values.chequeDetails.map((c, i) =>
      i === index ? { ...c, [field]: value } : c
    );
    setFieldValue("chequeDetails", updated);
  };

  const getOrgName = (id) =>
    organizations.find(o => o.organizationId === id)?.organizationName || "";

  const getOrgId = (name) =>
    organizations.find(o => o.organizationName === name)?.organizationId || "";

  /* ---------------- UI ---------------- */

  return (
    <div className={styles.container}>

      {/* ================= AGREEMENT INFO ================= */}
      <div className={styles.static_section}>
        <div className={styles.section_header_row}>
          <h4 className={styles.section_title}>Agreement Info</h4>
          <img
            src={dividerline}
            alt="divider"
            className={styles.dividerImage}
          />
        </div>

        <div className={styles.form_grid}>
          <Dropdown
            dropdownname="Agreement Company"
            value={getOrgName(values.agreementOrgId)}
            results={organizations.map(o => o.organizationName)}
            onChange={(e) =>
              setFieldValue("agreementOrgId", getOrgId(e.target.value))
            }
          />

          <Dropdown
            dropdownname="Agreement Type"
            value={values.agreementType}
            results={["Employment", "Contract", "Internship", "Consultant"]}
            onChange={handleChange}
            name="agreementType"
          />
        </div>

        <div className={styles.checkbox_row}>
          <input
            type="checkbox"
            className={styles.checkbox_input}
            checked={values.isCheckSubmit}
            onChange={(e) =>
              setFieldValue("isCheckSubmit", e.target.checked)
            }
          />
          <label>Submit Cheques?</label>
        </div>
      </div>

      {/* ================= CHEQUE INFO ================= */}
      {values.isCheckSubmit && (
        <>
          <div className={styles.section_header_row}>
            <h4 className={styles.section_title}>Cheque Info</h4>
             <img
            src={dividerline}
            alt="divider"
            className={styles.dividerImage}
          />
          </div>

          <div className={styles.cheque_list}>
            {values.chequeDetails.map((cheque, index) => (
              <AddFieldWidget
                key={index}
                index={index}
                title={`Cheque ${index + 1}`}
                enableFieldset={true}
                forceFieldset={true}

                /* ✅ FIRST CHEQUE IS STATIC */
                onRemove={
                  index === 0 ? noop : () => removeCheque(index)
                }
                onClear={
                  index === 0 ? noop : () => clearCheque(index)
                }
              >
                <div className={styles.form_grid}>
                  <InputBox
                    label="Cheque No"
                    value={cheque.chequeNo}
                    onChange={(e) =>
                      handleChequeChange(index, "chequeNo", e.target.value)
                    }
                  />

                  <InputBox
                    label="Bank Name"
                    value={cheque.chequeBankName}
                    onChange={(e) =>
                      handleChequeChange(index, "chequeBankName", e.target.value)
                    }
                  />

                  <InputBox
                    label="IFSC Code"
                    value={cheque.chequeBankIfscCode}
                    onChange={(e) =>
                      handleChequeChange(index, "chequeBankIfscCode", e.target.value)
                    }
                  />
                </div>
              </AddFieldWidget>
            ))}
          </div>

          {/* ================= ADD CHEQUE BUTTON ================= */}
          <div className={styles.addButtonContainer}>
            <button
              type="button"
              className={styles.addButton}
              onClick={addCheque}
            >
              + Add Cheque
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AgreementInfoUpdate;
