import React, {useState} from 'react';
import styles from './SignUp.module.scss';
import logo from '../../../assets/img/Logo.svg';
import abstractBg from '../../../assets/img/abstract-bg.svg';
import logoName from '../../../assets/img/logo-name.svg';
import Button from "../../../components/ui/Button/Button.jsx";
import GoogleButton from "../../../components/ui/Button/GoogleButton.jsx";
import InputField from "../../../components/ui/Input/InputField.jsx";
import {Link} from 'react-router-dom';

function SignUp(props) {

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.mainContainer}>

                <div className={styles.leftSide}>
                    <div className={styles.logo}>
                        <img src={logo} alt="logo"/>
                        <img src={logoName} alt="logoName"/>
                    </div>

                    <div className={styles.formContent}>
                        <h1>Sign up</h1>
                        <p className={styles.subtitle}>Start your 30-day free trial.</p>


                        <form>
                           <InputField
                               className={styles.inputMargin}
                               label='Name*'
                               placeholder='Enter your name'
                           />

                            <InputField
                                className={styles.inputMargin}
                                label='Email address*'
                                type='email'
                                placeholder='Enter your email'
                            />

                            <InputField
                                label='Password*'
                                type='password'
                                placeholder='Create a password'
                                hint='Must be at least 8 characters.'
                            />

                            <Button type='submit' className={styles.btnPrimary}>Get started</Button>
                            <GoogleButton onClick={() => console.log('Google login')} className={styles.btnGoogle}></GoogleButton>
                        </form>

                        <p className={styles.loginPrompt}>
                            Already have an account?
                            <Link to="/login"> Log in</Link>
                        </p>
                    </div>

                    <div className={styles.footer}>
                        <span>© ME Studio 2023</span>
                        <span>contact@mercure.studio</span>
                    </div>
                </div>

                <div className={styles.rightSide}>
                    <img src={abstractBg} className={styles.abstractBg} alt='abstractBg' />
                </div>
            </div>
        </div>
    );
}

export default SignUp;