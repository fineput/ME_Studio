import styles from './Button.module.scss'

const Button = ({children, onClick, className='', type = 'button'}) => {
    return (
        <button
            className={`${styles.baseButton} ${className}`}
            onClick={onClick}
            type={type}
        >
            {children}
        </button>
    )
}

export default Button;