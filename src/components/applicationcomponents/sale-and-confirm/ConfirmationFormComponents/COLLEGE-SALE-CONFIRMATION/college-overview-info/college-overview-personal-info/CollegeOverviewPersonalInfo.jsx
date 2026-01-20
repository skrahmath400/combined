import React from "react";
import styles from "./CollegeOverviewPersonalInfo.module.css";
import UploadPicture from "../../../../../../../widgets/UploadPicture/UploadPicture";

const CollegeOverviewPersonalInfo = ({ data }) => {
  console.log('🔵 CollegeOverviewPersonalInfo received data:', data);
  
  const quotaValue =
    data?.quotaName ||
    data?.quotaAdmissionReferredBy ||
    data?.admissionReferredByName ||
    "-";

  const isStaffQuota = typeof quotaValue === "string" && quotaValue.toLowerCase().includes("staff");

  const employeeName =
    data?.admissionReferredByName ||
    data?.employeeName ||
    data?.employee_name ||
    data?.referredByName ||
    data?.referred_by_name ||
    "";
  const employeeId =
    data?.admissionReferredByID ||
    data?.admissionReferredById ||
    data?.employeeId ||
    data?.employee_id ||
    data?.referredById ||
    data?.referred_by_id ||
    "";
  const employeeDisplay =
    employeeName && employeeId
      ? `${employeeName} - ${employeeId}`
      : employeeName || employeeId || "-";

  return (
    <div className={styles.wrapper}>
      {/* LEFT: Profile Image */}
      <div className={styles.leftBlock}>
        <div className={styles.imageWrapper}>
          {/* <img
            src="/student.png" 
            alt="Profile"
            className={styles.profileImg}
          />
          <button className={styles.editBtn}>✎ Edit</button>
          <span className={styles.maxSizeText}>max image size is 300kb</span> */}
        <UploadPicture/>

        </div>
      </div>

      {/* RIGHT: Personal Information */}
      <div className={styles.rightBlock}>
        <div className={styles.headerRow}>
          <span className={styles.sectionTitle}>Personal Information</span>
          <div className={styles.line}></div>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.label}>First Name</span>
            <span className={styles.value}>{data?.firstName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Last Name</span>
            <span className={styles.value}>{data?.lastName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Gender</span>
            <span className={styles.value}>{data?.genderName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Aapar No</span>
            <span className={styles.value}>{data?.apaarNo || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Date of Birth</span>
            <span className={styles.value}>{data?.dob ? new Date(data.dob).toLocaleDateString('en-GB') : '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Admission Referred by / Quota</span>
            <span className={styles.value}>{quotaValue}</span>
          </div>

          {isStaffQuota && (
            <div className={styles.infoItem}>
              <span className={styles.label}>Employee Name + ID</span>
              <span className={styles.value}>{employeeDisplay}</span>
            </div>
          )}

          {/* <div className={styles.infoItem}>
            <span className={styles.label}>Quota</span>
            <span className={styles.value}>{data?.quotaName || '-'}</span>
          </div> */}

          <div className={styles.infoItem}>
            <span className={styles.label}>Aadhar Card No</span>
            <span className={styles.value}>{data?.aadharNo || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Admission Type</span>
            <span className={styles.value}>{data?.admissionTypeName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Food type</span>
            <span className={styles.value}>{data?.foodTypeName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Blood Group</span>
            <span className={styles.value}>{data?.bloodGroupName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Caste</span>
            <span className={styles.value}>{data?.casteName || '-'}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.label}>Religion</span>
            <span className={styles.value}>{data?.religionName || '-'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeOverviewPersonalInfo;
