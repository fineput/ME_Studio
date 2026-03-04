import React from 'react';
import styles from './Checkbox.module.scss';

const Checkbox = ({label, checked, onChange, className = ''}) => {
    return (
        <label className={`${styles.checkboxContainer} ${className}`}>
            <input
                type='checkbox'
                checked={checked}
                onChange={onChange}
            />
            <span className={styles.checkmark}></span>
            {label && <span className={styles.labelTexts}>{label}</span>}
        </label>
    );
};

export default Checkbox;