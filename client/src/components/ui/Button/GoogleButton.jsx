import Button from "./Button.jsx";
import googleLogo from '../../../assets/img/google-logo.svg';
import styles from './Button.module.scss';

const GoogleButton = ({onClick, className}) => {
    return (
        <Button
            onClick={onClick}
            className={`${styles.googleVariant} ${className}`}
        >
            <img src={googleLogo} alt="Google" className={styles.googleIcon}/>
            Sign up with Google
        </Button>
    )
}

export default GoogleButton;