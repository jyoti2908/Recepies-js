import { useState } from "react";

function Login() {
    const [showLoginForm, setShowLoginForm] = useState(false);
    const [userName, setUserName] = useState('')
    const [userPassword, setUserPassword] = useState('')
    const [showMessage, setShowMessage] = useState(false)

    const [showSignForm, setShowSignForm] = useState(false);
    const [userEmail, setUserEmail] = useState(false);

    function handleLoginClick() {
        setShowLoginForm(true);
    }
    function handleSignClick() {
        setShowSignForm(true);
    }

    function handleLoginSubmit() {
        if (!userName) {
            alert("Please Enter your Username")
        } else if (userPassword.length < 6) {
            alert("Password should be of atleast 6 digits")
        } else {
            setShowMessage(true)
            // setTimeout(() => {
            //     setShowMessage(false);
            //     setShowLoginForm(false);
            //     setUserName('');
            //     setUserPassword('');
            // }, 1000)
        }
    }

    function handleSignSubmit() {
        if (!userName) {
            alert("Please Enter your Username")
        } else if (userPassword.length < 6) {
            alert("Password should be of atleast 6 digits")
        } else if (!userEmail) {
            alert('Enter valid email address')
        } else {
            setShowMessage(true)
            setTimeout(() => {
                setShowMessage(false);
                setShowSignForm(false);
                setUserName('');
                setUserPassword('');
                setUserEmail('');
            }, 1000)
        }
    }



    return (
        <div>
            {!showLoginForm && <button className="loginNext" onClick={handleLoginClick}>LOGIN</button>}
            {!showSignForm && <button className="sign" onClick={handleSignClick}>SIGN UP</button>}
            <div>
                {showLoginForm && (
                    <div className="loginForm">
                        <form>
                            <label>Username:</label>
                            <input className='name' type="text" placeholder="Enter your name" value={userName}
                                title="Username can be your Email or Contact number"
                                onChange={(e) => (setUserName(e.target.value))} /><br />

                            <label>Password:</label>
                            <input className='name' type="password" placeholder="Enter your Password" value={userPassword}
                                title="Password should be strong with number, Uppercase and strong characters"
                                onChange={(e) => (setUserPassword(e.target.value))} />
                        </form>
                        {showMessage && <div className="success"> Login Successfull!</div>}
                        <div>
                            <button className="submit" type="submit" onClick={handleLoginSubmit}>Submit</button>
                        </div>

                    </div>
                )}

            </div>

            <div>
                {showSignForm && (
                    <div>
                        <form>
                            <label>Username:</label>
                            <input type="text" placeholder="Enter your name" value={userName}
                                title="Username can be your Email or Contact number"
                                onChange={(e) => (setUserName(e.target.value))} /><br />

                            <label>Password:</label>
                            <input type="password" placeholder="Enter your Password" value={userPassword}
                                title="Password should be strong with number, Uppercase and strong characters"
                                onChange={(e) => (setUserPassword(e.target.value))} /><br />

                            <label>Email</label>
                            <input type="text" placeholder="Enter your Mail id" value={userEmail}
                                title="Enter valid Email id"
                                onChange={(e) => (setUserEmail(e.target.value))} />
                        </form>

                        <div>
                            <button type="submit" onClick={handleSignSubmit}>Submit</button>
                        </div>
                        {showMessage && <div> Signed Up Successfully!</div>}
                    </div>
                )}

            </div>
        </div>
    )
}
export default Login;