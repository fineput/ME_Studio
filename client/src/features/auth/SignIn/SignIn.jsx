import React, {useState} from 'react';
import styles from "./SignIn.module.scss";
import logo from "../../../assets/img/Logo.svg";
import InputField from "../../../components/ui/Input/InputField.jsx";
import Button from "../../../components/ui/Button/Button.jsx";
import GoogleButton from "../../../components/ui/Button/GoogleButton.jsx";
import {Link} from "react-router-dom";
import Checkbox from "../../../components/ui/Checkbox/Checkbox.jsx";


function SignIn(props) {
    const [rememberMe, setRememberMe] = useState(false);

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.mainContainer}>

                <div className={styles.mainSide}>
                    <div className={styles.logo}>
                        <img src={logo} alt="logo"/>
                    </div>

                    <div className={styles.formContent}>
                        <h1>Sign in</h1>
                        <p className={styles.subtitle}>Welcome back! Please enter your details.</p>


                        <form>
                            <InputField
                                className={styles.inputMargin}
                                label='Email address'
                                type='email'
                                placeholder='Enter your email'
                            />

                            <InputField
                                className={styles.inputMargin}
                                label='Password'
                                type='password'
                                placeholder='Enter a password'
                            />

                            <div className={styles.extraActions}>
                                <Checkbox
                                    label="Remember for 30 days"
                                    checked={rememberMe}
                                    onChange={() => setRememberMe(!rememberMe)}
                                />
                                <p className={styles.actionLink}>
                                    <Link to="/" className={styles.actionLink}>Forgot password</Link>
                                </p>
                            </div>

                            <Button type='submit' className={styles.btnPrimary}>Get started</Button>
                            <GoogleButton onClick={() => console.log('Google login')} className={styles.btnGoogle}></GoogleButton>
                        </form>

                        <p className={styles.actionLink}>
                            Don’t have an account?
                            <Link to="/registration"> Sign up</Link>
                        </p>
                    </div>

                    <div className={styles.footer}>
                        <span>© ME Studio 2023</span>
                        <span>contact@mercure.studio</span>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default SignIn;