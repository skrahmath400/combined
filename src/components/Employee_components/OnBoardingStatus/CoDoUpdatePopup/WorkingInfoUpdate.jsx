import React, { useEffect, useRef } from "react";
import { Formik, Form } from "formik";
import styles from "./WorkingInfoUpdate.module.css";
import Dropdown from "../../../../widgets/Employee_widgets/Dropdown/Dropdown";
import InputBox from "../../../../widgets/Employee_widgets/Inputbox/InputBox";
import { useEmployeeProfileView } from "../../../../queries/Employee_queries/do/getpapis/useEmployeeProfileView";
import {
    updateBasicInfo,
    useEmployeeFormQueries
} from "../../../../queries/Employee_queries/onBoardingForms/dropDownApi/useEmployeeFormData";

/* =========================
   HELPERS
========================= */
const getNameById = (id, list = []) =>
    list.find(item => Number(item.id) === Number(id))?.name || "";

const getIdByName = (name, list = []) =>
    list.find(item => item.name === name)?.id || "";

/* =========================
   COMPONENT
========================= */
const WorkinginfoUpdate = ({ activeId, onSuccess, onSaveRef }) => {
    const formikRef = useRef();

    /* =========================
       FETCH DATA
    ========================= */
    const { data: profileData } = useEmployeeProfileView(activeId);
    const { dropdowns } = useEmployeeFormQueries();

    /* =========================
       INITIAL VALUES
    ========================= */
    const initialValues = {
        stateId: "",
        campusId: "",
        campusCode: "",
        campusType: "",
        location: "",
        buildingId: "",
        managerId: "",
        empWorkModeId: "",
        joinTypeId: "",
        totalExperience: "",
        replacedByEmpId: "",
        modeOfHiringId: "",
        hiredByEmpId: "",
        dateOfJoin: "",

        /* PERSONAL / STATUTORY */
        adhaarName: "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        age: "",
        maritalStatus: "",
        gender: "",
        employeeType: "",
        adhaarEnrolmentNo: "",
        pancardNum: "",
        sscNo: "",
        previousUanNo: "",
        categoryId: "",
        bloodGroupId: "",
        qualificationId: ""
    };

    const STATE_OPTIONS = [
        { id: 1, name: "Telangana" },
        { id: 2, name: "Andhra Pradesh" },
        { id: 3, name: "Karnataka" },
        { id: 4, name: "Tamil Nadu" }
    ];

    /* =========================
       SUBMIT
    ========================= */
    const handleSubmit = async (values) => {
        try {
            const payload = {
                ...values,
                stateId: Number(values.stateId),
                campusId: Number(values.campusId),
                buildingId: Number(values.buildingId),
                managerId: Number(values.managerId),
                empWorkModeId: Number(values.empWorkModeId),
                joinTypeId: Number(values.joinTypeId),
                replacedByEmpId: values.replacedByEmpId
                    ? Number(values.replacedByEmpId)
                    : null,
                modeOfHiringId: Number(values.modeOfHiringId),
                hiredByEmpId: Number(values.hiredByEmpId),
                categoryId: Number(values.categoryId),
                bloodGroupId: Number(values.bloodGroupId),
                qualificationId: Number(values.qualificationId),
                tempPayrollId: activeId,
                updatedBy: 0
            };

            await updateBasicInfo(activeId, payload);
            alert("Updated Successfully");
            onSuccess?.();
        } catch (err) {
            console.error(err);
            alert("Update Failed");
        }
    };

    /* =========================
       EXTERNAL SAVE
    ========================= */
    useEffect(() => {
        if (onSaveRef) {
            onSaveRef.current = () => formikRef.current?.submitForm();
        }
    }, [onSaveRef]);

    /* =========================
       PREFILL
    ========================= */
    useEffect(() => {
        if (profileData && formikRef.current) {
            const d = profileData;
            formikRef.current.setValues({
                stateId: d.stateId || "",
                campusId: d.campusId || "",
                campusCode: d.campusCode || "",
                campusType: d.campusType || "",
                location: d.location || "",
                buildingId: d.buildingId || "",
                managerId: d.managerId || "",
                empWorkModeId: d.empWorkModeId || "",
                joinTypeId: d.joinTypeId || "",
                totalExperience: d.totalExperience || "",
                replacedByEmpId: d.replacedByEmpId || "",
                modeOfHiringId: d.modeOfHiringId || "",
                hiredByEmpId: d.hiredByEmpId || "",
                dateOfJoin: d.joiningDate?.split("T")[0] || "",

                adhaarName: d.adhaarName || "",
                firstName: d.firstName || "",
                lastName: d.lastName || "",
                dateOfBirth: d.dateOfBirth || "",
                age: d.age || "",
                maritalStatus: d.maritalStatus || "",
                gender: d.gender || "",
                employeeType: d.employeeType || "",
                adhaarEnrolmentNo: d.adhaarEnrolmentNo || "",
                pancardNum: d.pancardNum || "",
                sscNo: d.sscNo || "",
                previousUanNo: d.previousUanNo || "",
                categoryId: d.categoryId || "",
                bloodGroupId: d.bloodGroupId || "",
                qualificationId: d.qualificationId || ""
            });
        }
    }, [profileData]);

    return (
        <Formik
            innerRef={formikRef}
            initialValues={initialValues}
            enableReinitialize
            onSubmit={handleSubmit}
        >
            {({ values, handleChange, setFieldValue }) => {
                const joinTypeLabel =
                    getNameById(values.joinTypeId, dropdowns.joinTypes)?.toLowerCase() || "";

                const isExperienced = joinTypeLabel.includes("experienced");
                const isReplacement = joinTypeLabel.includes("replacement");

                return (
                    <Form className={styles.container}>
                        <div className={styles.form_grid}>

                            {/* CAMPUS INFO */}
                            <Dropdown
                                dropdownname="State"
                                value={STATE_OPTIONS.find(s => s.id === values.stateId)?.name || ""}
                                results={STATE_OPTIONS.map(s => s.name)}
                                onChange={(e) => {
                                    const selected = STATE_OPTIONS.find(
                                        s => s.name === e.target.value
                                    );

                                    setFieldValue("stateId", selected ? selected.id : "");
                                    setFieldValue("campusId", "");
                                    setFieldValue("buildingId", "");
                                }}
                            />

                            <Dropdown dropdownname="Campus" value={getNameById(values.campusId, dropdowns.campuses)} results={dropdowns.campuses.map(c => c.name)} disabled />
                            <InputBox label="Campus Code" value={values.campusCode} disabled />
                            <InputBox label="Campus Type" value={values.campusType} disabled />
                            <InputBox label="Location" value={values.location} disabled />
                            <Dropdown dropdownname="Building" value={getNameById(values.buildingId, dropdowns.buildings)} results={dropdowns.buildings.map(b => b.name)} disabled />

                            {/* WORK DETAILS */}
                            <Dropdown dropdownname="Manager" value={getNameById(values.managerId, dropdowns.employees)} results={dropdowns.employees.map(e => e.name)} onChange={(e) => setFieldValue("managerId", getIdByName(e.target.value, dropdowns.employees))} />
                            <Dropdown dropdownname="Working Mode" value={getNameById(values.empWorkModeId, dropdowns.workModes)} results={dropdowns.workModes.map(w => w.name)} onChange={(e) => setFieldValue("empWorkModeId", getIdByName(e.target.value, dropdowns.workModes))} />
                            <Dropdown dropdownname="Joining As" value={getNameById(values.joinTypeId, dropdowns.joinTypes)} results={dropdowns.joinTypes.map(j => j.name)} onChange={(e) => { setFieldValue("joinTypeId", getIdByName(e.target.value, dropdowns.joinTypes)); setFieldValue("totalExperience", ""); setFieldValue("replacedByEmpId", ""); }} />

                            {isExperienced && (
                                <InputBox label="Total Experience" name="totalExperience" value={values.totalExperience} onChange={handleChange} />
                            )}

                            {isReplacement && (
                                <Dropdown dropdownname="Replacement Employee" value={getNameById(values.replacedByEmpId, dropdowns.employees)} results={dropdowns.employees.map(e => e.name)} onChange={(e) => setFieldValue("replacedByEmpId", getIdByName(e.target.value, dropdowns.employees))} />
                            )}

                            <Dropdown dropdownname="Mode Of Hiring" value={getNameById(values.modeOfHiringId, dropdowns.hiringModes)} results={dropdowns.hiringModes.map(h => h.name)} onChange={(e) => setFieldValue("modeOfHiringId", getIdByName(e.target.value, dropdowns.hiringModes))} />
                            <Dropdown dropdownname="Hired By" value={getNameById(values.hiredByEmpId, dropdowns.employees)} results={dropdowns.employees.map(e => e.name)} onChange={(e) => setFieldValue("hiredByEmpId", getIdByName(e.target.value, dropdowns.employees))} />
                            <InputBox label="Date of Joining" type="date" name="dateOfJoin" value={values.dateOfJoin} onChange={handleChange} />

                            {/* PERSONAL DETAILS */}
                            <InputBox label="Aadhaar Name" name="adhaarName" value={values.adhaarName} onChange={handleChange} />
                            <InputBox label="First Name" name="firstName" value={values.firstName} onChange={handleChange} />
                            <InputBox label="Last Name" name="lastName" value={values.lastName} onChange={handleChange} />
                            <InputBox label="Date of Birth" type="date" name="dateOfBirth" value={values.dateOfBirth} onChange={handleChange} />
                            <InputBox label="Age" name="age" value={values.age} disabled />
                            <InputBox label="Gender" name="gender" value={values.gender} onChange={handleChange} />
                            <InputBox label="Marital Status" name="maritalStatus" value={values.maritalStatus} onChange={handleChange} />
                            <InputBox label="Employee Type" name="employeeType" value={values.employeeType} onChange={handleChange} />

                            {/* STATUTORY */}
                            <InputBox label="Aadhaar Enrolment No" name="adhaarEnrolmentNo" value={values.adhaarEnrolmentNo} onChange={handleChange} />
                            <InputBox label="PAN Number" name="pancardNum" value={values.pancardNum} onChange={handleChange} />
                            <InputBox label="SSC No" name="sscNo" value={values.sscNo} onChange={handleChange} />
                            <InputBox label="Previous UAN No" name="previousUanNo" value={values.previousUanNo} onChange={handleChange} />

                            {/* CLASSIFICATION */}
                            <Dropdown dropdownname="Category" value={getNameById(values.categoryId, dropdowns.categories)} results={dropdowns.categories.map(c => c.name)} onChange={(e) => setFieldValue("categoryId", getIdByName(e.target.value, dropdowns.categories))} />
                            <Dropdown dropdownname="Blood Group" value={getNameById(values.bloodGroupId, dropdowns.bloodGroups)} results={dropdowns.bloodGroups.map(b => b.name)} onChange={(e) => setFieldValue("bloodGroupId", getIdByName(e.target.value, dropdowns.bloodGroups))} />
                            <Dropdown dropdownname="Highest Qualification" value={getNameById(values.qualificationId, dropdowns.qualifications)} results={dropdowns.qualifications.map(q => q.name)} onChange={(e) => setFieldValue("qualificationId", getIdByName(e.target.value, dropdowns.qualifications))} />

                        </div>
                    </Form>
                );
            }}
        </Formik>
    );
};

export default WorkinginfoUpdate;
