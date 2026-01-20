import React, { useState, useRef } from "react";
import styles from "../EmployeeNavOverview/CategoryInfoContainer.module.css";
import EditPopup from "../../../../widgets/Employee_widgets/Popup/EditPopup";
import BankInfoWidget from '../../../../widgets/Employee_widgets/InfoCard/BankInfoWidget';
import AddressInfoUpdate from "../CoDoUpdatePopup/AddressInfoUpdate";
import { useAddressGetQuery } from "../../../../queries/Employee_queries/onBoardingForms/postApi/useAddressQueries";
import { useParams } from "react-router-dom";
import addressinfopopicon from "../../../../assets/Employee_asserts/BasicInfoIcons/addressinfopopicon.svg";
const AddressInfo = ({ activeId }) => {
  const { employeeId } = useParams();
  const tempId = activeId || employeeId;

  const [showEdit, setShowEdit] = useState(false);
  const saveRef = useRef(null);

  const { data: savedData, refetch } = useAddressGetQuery(tempId);

  /* =========================
     GET ADDRESS DATA
  ========================= */
  const getAddressData = (type) => {
    if (!savedData) return null;

    if (type === "current" && savedData.currentAddress)
      return savedData.currentAddress;

    if (type === "permanent" && savedData.permanentAddress)
      return savedData.permanentAddress;

    if (type === "current" && Array.isArray(savedData.CURR) && savedData.CURR.length > 0)
      return savedData.CURR[0];

    if (type === "permanent" && Array.isArray(savedData.PERM) && savedData.PERM.length > 0)
      return savedData.PERM[0];

    return null;
  };

  const currData = getAddressData("current");
  const permData = getAddressData("permanent");
  const isSame = savedData?.permanentAddressSameAsCurrent;

  /* ✅ KEY FIX: show permanent section ONLY if data exists */
  const hasPermanentAddress = isSame || !!permData;

  /* =========================
     FORMAT DISPLAY DATA
  ========================= */
  const formatAddressData = (data) => {
    if (!data) return [];
    return [
      { label: "Address Line 1", value: data.houseNo || data.addressLine1 || "-" },
      { label: "City", value: data.cityName || data.city || "-" },
      { label: "District", value: data.districtName || data.district || "-" },
      { label: "State", value: data.stateName || data.state || "-" },
      { label: "Pincode", value: data.postalCode || data.pin || data.pincode || "-" },
    ];
  };

  const currentAddressDisplay = formatAddressData(currData);
  const permanentAddressDisplay =
    isSame && currData ? currentAddressDisplay : formatAddressData(permData);

  return (
    <div className={styles.address_Info_Container}>
      <div className={styles.address_accordians}>
        
        {/* CURRENT ADDRESS – ALWAYS SHOWN */}
        <BankInfoWidget
          title="Current Address"
          data={currentAddressDisplay}
          onEdit={() => setShowEdit(true)}
        />

        {/* ✅ PERMANENT ADDRESS – ONLY IF DATA EXISTS */}
        {hasPermanentAddress && (
          <BankInfoWidget
            title="Permanent Address"
            data={permanentAddressDisplay}
          />
        )}
      </div>

      {/* EDIT POPUP */}
      <EditPopup
        isOpen={showEdit}
        title="Address Info"
  subtitle="Edits the saved address information"
  icon={addressinfopopicon}
        onClose={() => setShowEdit(false)}
        onSave={() => {
          if (saveRef.current) {
            saveRef.current();
          }
        }}
      >
        <AddressInfoUpdate
          activeId={tempId}
          onSaveRef={saveRef}
          onSuccess={() => {
            setShowEdit(false);
            refetch();
          }}
        />
      </EditPopup>
    </div>
  );
};

export default AddressInfo;
