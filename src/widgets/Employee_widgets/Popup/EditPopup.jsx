import React, { useRef, useEffect } from "react";
import styles from "./EditPopup.module.css";
import Button from "../../../widgets/Employee_widgets/Button/Button";
import rightarrow from "../../../assets/Employee_asserts/managermappingsearch/rightarrow";
import closeIcon from "../../../assets/Employee_asserts/icons/closemodalicon.svg";

const EditPopup = ({
  isOpen,
  onClose,
  onSave,
  title,
  subtitle,
  icon,
  children,
  cancelText = "Cancel",
  saveText = "Save",
  showFooter = true,
}) => {
  const contentRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e) => {
      if (contentRef.current && !contentRef.current.contains(e.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.popup} ref={contentRef}>
        {/* HEADER */}
        {/* HEADER */}
<div className={styles.header}>
  <div className={styles.headerCenter}>
    {icon && (
      <div className={styles.iconWrapper}>
        <img src={icon} alt="icon" />
      </div>
    )}

    <h3 className={styles.title}>{title}</h3>

    {subtitle && (
      <p className={styles.subtitle}>{subtitle}</p>
    )}
  </div>

  <img
    src={closeIcon}
    alt="close"
    className={styles.closeIcon}
    onClick={onClose}
  />
</div>


        {/* BODY */}
        <div className={styles.body}>{children}</div>

        {/* FOOTER */}
        {showFooter && (
          <div className={styles.footer}>
            <Button
              buttonname={cancelText}
              variant="secondary"
              onClick={onClose}
              width="110px"
            />
            <Button
              buttonname={saveText}
              variant="primary"
              onClick={onSave}
              righticon={rightarrow}
              width="110px"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default EditPopup;