import { useState } from 'react';
import { styled } from 'styled-components';
import Button from './Button';
import Input from './InputLabel'

const ControlContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`

const Para = styled.p`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      {/* <div className="controls">
      </div> */}
      <ControlContainer>
        {/* <Para> */}
          {/* <label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</label> */}
          {/* <Label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</Label> */}
          {/* <Label $invalid={emailNotValid}>Email</Label> */}
          {/* <input
            type="email"
            className={emailNotValid ? 'invalid' : undefined}
            onChange={(event) => handleInputChange('email', event.target.value)}
            /> */}
          <Input
            label = "Email"
            type="email"
            // className={emailNotValid ? 'invalid' : undefined}
            $invalid={emailNotValid}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        {/* </Para> */}
        {/* <Para> */}
          {/* <label className={`label ${passwordNotValid ? 'invalid' : ''}`}>Password</label> */}
          {/* <Label className={`label ${passwordNotValid ? 'invalid' : ''}`}>Password</Label> */}
          {/* <Label $invalid={passwordNotValid}>Password</Label> */}
          {/* <input
            type="password"
            className={passwordNotValid ? 'invalid' : undefined}
            onChange={(event) =>
              handleInputChange('password', event.target.value)
            }
            /> */}
          <Input
            label = "Password"
            type="password"
            // className={passwordNotValid ? 'invalid' : undefined}
            $invalid={passwordNotValid}
            onChange={(event) => handleInputChange('password', event.target.value)}
          />
        {/* </Para> */}
      </ControlContainer>
      <div className="actions">
        <button type="button" className="text-button">
          Create a new account
        </button>
        <Button className='button' onClick={handleLogin}>Sign In</Button>
      </div>
    </div>
  );
}
