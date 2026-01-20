import React, { useState, useEffect } from "react";
import styles from "../Remapping/MainContentGrid.module.css";

import EmployeeDetailsCard from "../EmployeeDetailsCard/EmployeeDetailsCard";
import AddEmployeeWidget from "../../../../widgets/Employee_widgets/ManagerMappingAndUnmappingWidgets/AddNewEmployee(Blank)/AddEmployeeWidget";
import UnmappingForm from "./UnmappingForm";
import AddNewEmployeePopup from "../AddNewEmployeePopup/AddNewEmployeePopup";

import backarrow from "../../../../assets/Employee_asserts/managermappingsearch/topleftarrow.svg";
import { useNavigate, useLocation } from "react-router-dom";

import { fetchBatchCampusAddresses } from "../../../../queries/Employee_queries/managerMapping/managerMapping";
const convertEmployeeToGridFormat = (emp, apiData = {}) => {
  return {
    id: emp.payRollId || emp.payrollId,
    name: emp.empName || "—",
    department: emp.departmentName || "—",
    level: emp.employeeTypeName || "—",
    type: emp.modeOfHiringName || "—",
    phoneNumber: apiData.employeeMobileNo || null,
    city: apiData.city || null,
    cityId: apiData.cityId || null,
    email: emp.email || null,
    campus: {
      id: apiData.campusId || emp.campusId,
      name: emp.campusName || "—",
      address: apiData.fullAddress || "—"
    },
    reportingManager: apiData.reportingManagerName || "—",
    managerId: apiData.managerId || null,
    manager: apiData.managerName || "—",
    reportingManagerId: apiData.reportingManagerId || null,
    project: emp.projectName || "—"
  };
};
const UnmappingContentGrid = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const goBack = () => navigate(-1);
  const selectedEmployees = location.state?.selectedEmployees || [];
  const [employees, setEmployees] = useState([]);
  const [isAddEmployeePopupOpen, setIsAddEmployeePopupOpen] = useState(false);
 
  /** * 🎯 Logic for UI Change:
   * We keep an array of IDs that have been successfully unmapped.
   */
  const [unmappedEmployees, setUnmappedEmployees] = useState([]);
 
  const handleUnmapSuccess = (payrollId) => {
    setUnmappedEmployees((prev) => [...prev, payrollId]);
  };
 
  const handleResetUnmap = (payrollId) => {
    setUnmappedEmployees((prev) => prev.filter(id => id !== payrollId));
  };
 
  /* 🔹 Initial load – selected employees */
  useEffect(() => {
    if (selectedEmployees.length === 0) return;
    const payrollIds = selectedEmployees.map(emp => emp.payRollId);
    fetchBatchCampusAddresses(payrollIds)
      .then(res => {
        const apiResponse = res.data || [];
        const apiMap = {};
        apiResponse.forEach(item => {
          apiMap[item.payrollId] = item;
        });
        const mergedEmployees = selectedEmployees.map(emp =>
          convertEmployeeToGridFormat(emp, apiMap[emp.payRollId])
        );
        setEmployees(mergedEmployees);
      })
      .catch(err => {
        console.error("Failed to fetch campus details", err);
      });
  }, [selectedEmployees]);
  /* 🔹 Add employee popup */
  const handleAddEmployeeClick = () => {
    setIsAddEmployeePopupOpen(true);
  };
 
  const handleAddEmployees = (newSelectedEmployees) => {
    // 1. Map the popup data back to the format the 'convert' helper expects
    const normalizedEmployees = newSelectedEmployees.map(emp => ({
      payRollId: emp.id, // convert helper looks for payRollId
      empId: emp.empId,
      empName: emp.name, // convert helper looks for empName
      departmentName: emp.dept, // convert helper looks for departmentName
      employeeTypeName: emp.level, // convert helper looks for employeeTypeName
      modeOfHiringName: emp.status,// convert helper looks for modeOfHiringName
      campusId: emp.campusId,
      campusName: emp.campusName
    }));
 
    const payrollIds = normalizedEmployees.map(emp => emp.payRollId);
 
    fetchBatchCampusAddresses(payrollIds)
      .then(res => {
        // res.data should be an array. Ensure it exists.
        const apiResponse = res.data || [];
        const apiMap = {};
        apiResponse.forEach(item => {
          apiMap[item.payrollId] = item;
        });
 
        const formatted = normalizedEmployees.map(emp =>
          convertEmployeeToGridFormat(emp, apiMap[emp.payRollId])
        );
 
        setEmployees(prev => {
          const existingIds = new Set(prev.map(e => e.id));
          const filtered = formatted.filter(e => !existingIds.has(e.id));
          return [...prev, ...filtered];
        });
      })
      .catch(err => console.error("Failed to fetch details", err));
  };
  return (
    <div className={styles.mainContentGrid}>
      {/* Header */}
      <div className={styles.topRow}>
        <img
          src={backarrow}
          alt="back"
          className={styles.backIcon}
          onClick={goBack}
        />
        <div className={styles.modeheader}>
          <h2 className={styles.title}>Unmap Employees</h2>
          <p className={styles.subtitle}>Unmap each of employees</p>
        </div>
      </div>
      {/* Grid */}
      <div className={styles.employeeGrid}>
        {employees.map((employee, index) => {
          // Check if this specific employee is unmapped
          const isSuccess = unmappedEmployees.includes(employee.id);
          return (
            <div key={employee.id || index} className={styles.gridColumn}>
              {/* Pass the success state to the Card to hide Campus Details */}
              <EmployeeDetailsCard
                employee={employee}
                isUnmapped={isSuccess}
              />
             
              {/* Pass success state and the handler to the Form */}
              <UnmappingForm
                employee={employee}
                onSuccess={() => handleUnmapSuccess(employee.id)}
                onResetUnmap={() => handleResetUnmap(employee.id)}
                isUnmapped={isSuccess}
              />
            </div>
          );
        })}
        <div className={styles.gridColumn}>
          <AddEmployeeWidget onClick={handleAddEmployeeClick} />
        </div>
      </div>
      {/* Popup */}
      <AddNewEmployeePopup
        isOpen={isAddEmployeePopupOpen}
        onClose={() => setIsAddEmployeePopupOpen(false)}
        onAddEmployees={handleAddEmployees}
      />
    </div>
  );
};
export default UnmappingContentGrid;