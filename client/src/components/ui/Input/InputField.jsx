import styles from './InputField.module.scss';
import viewPassword from '../../../assets/img/view-password.svg';
import offPassword from '../../../assets/img/off-password.svg';
import {useState} from "react";

const InputField = ({label, type='text', placeholder, hint, className = ''}) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';

    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className={`${styles.formGroup} ${className}`}>
            {label && <label>{label}</label>}

            <div className={styles.inputWrapper}>
                <input
                    type={inputType}
                    placeholder={placeholder}
                />

                {isPassword && (
                    <div
                        className={styles.eyeIcon}
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        <img
                            src={showPassword ? offPassword : viewPassword}
                            alt='toggle password'
                        />
                    </div>
                )}
            </div>
            {hint && <p className={styles.hint}>{hint}</p>}
        </div>
    )
}

export default InputField;