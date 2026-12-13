// import React, { useState } from 'react';
// import axios from 'axios';
// import { API_END_POINT } from '../../utils/constant';
// import toast from 'react-hot-toast';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { setLoading, setUser } from '../../redux/userSlice';

// const Login = () => {
//     const [isLogin, setIsLogin] = useState(false);
//     const [fullName, setFullName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     // Individual hover states
//     const [hoverFullName, setHoverFullName] = useState(false);
//     const [hoverEmail, setHoverEmail] = useState(false);
//     const [hoverPassword, setHoverPassword] = useState(false);
//     const [hoverButton, setHoverButton] = useState(false);

//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const isLoading = useSelector(store => store.app.isLoading);

//     const loginHandler = () => {
//         setIsLogin(!isLogin);
//     }

//     const getInputData = async (e) => {
//         e.preventDefault();
//         dispatch(setLoading(true));
//         if (isLogin) {
//             const user = { email, password };
//             try {
//                 const res = await axios.post(`${API_END_POINT}/login`, user, {
//                     headers: {
//                         'Content-Type': 'application/json'
//                     },
//                     withCredentials: true
//                 });
//                 if (res.data.success) {
//                     toast.success(res.data.message);
//                 }
//                 dispatch(setUser(res.data.user));
//                 navigate("/");
//             } catch (error) {
//                 toast.error(error.response.data.message);
//                 console.log(error);
//             } finally {
//                 dispatch(setLoading(false));
//             }
//         } else {
//             const user = { fullName, email, password };
//             try {
//                 const res = await axios.post(`${API_END_POINT}/register`, user, {
//                     headers: {
//                         'Content-Type': 'application/json'
//                     },
//                     withCredentials: true
//                 });
//                 if (res.data.success) {
//                     toast.success(res.data.message);
//                 }
//                 setIsLogin(true);
//             } catch (error) {
//                 toast.error(error.response.data.message);
//                 console.log(error);
//             } finally {
//                 dispatch(setLoading(false));
//             }
//         }
//         setFullName("");
//         setEmail("");
//         setPassword("");
//     }

//     return (
//         <div style={{
//             minHeight: '100vh',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             backgroundImage: 'url(https://wallpapercave.com/wp/wp10615910.jpg)',
//             backgroundSize: 'cover',
//         }}>
//             <form onSubmit={getInputData} style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 width: '25%',
//                 padding: '3rem',
//                 borderRadius: '40px',
//                 backgroundColor: 'rgba(0, 0, 0, 0.95)',
//                 position: 'relative',
//                 zIndex: 2,
//                 alignItems: 'center',
//             }}>
//                 <h1 style={{
//                     fontSize: '2rem',
//                     marginBottom: '1.5rem',
//                     fontWeight: 'bold',
//                     color: 'white',
//                     textAlign: 'center',
//                 }}>
//                     {isLogin ? "Login" : "Signup"}
//                 </h1>
//                 <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
//                     {!isLogin && <input
//                         value={fullName}
//                         onChange={(e) => setFullName(e.target.value)}
//                         type='text'
//                         placeholder='Fullname'
//                         style={{
//                             width: '100%',
//                             padding: '0.75rem',
//                             marginBottom: '1rem',
//                             border: '2px solid #ff5860',
//                             borderRadius: '50px',
//                             backgroundColor: '#333',
//                             color: '#fff',
//                             fontSize: '1rem',
//                             boxShadow: hoverFullName ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
//                         }}
//                         onMouseEnter={() => setHoverFullName(true)}
//                         onMouseLeave={() => setHoverFullName(false)}
//                     />}
//                     <input
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         type='email'
//                         placeholder='Email'
//                         style={{
//                             width: '100%',
//                             padding: '0.75rem',
//                             marginBottom: '1rem',
//                             border: '2px solid #ff5860',
//                             borderRadius: '50px',
//                             backgroundColor: '#333',
//                             color: '#fff',
//                             fontSize: '1rem',
//                             boxShadow: hoverEmail ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
//                         }}
//                         onMouseEnter={() => setHoverEmail(true)}
//                         onMouseLeave={() => setHoverEmail(false)}
//                     />
//                     <input
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         type='password'
//                         placeholder='Password'
//                         style={{
//                             width: '100%',
//                             padding: '0.75rem',
//                             marginBottom: '1rem',
//                             border: '2px solid #ff5860',
//                             borderRadius: '50px',
//                             backgroundColor: '#333',
//                             color: '#fff',
//                             fontSize: '1rem',
//                             boxShadow: hoverPassword ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
//                         }}
//                         onMouseEnter={() => setHoverPassword(true)}
//                         onMouseLeave={() => setHoverPassword(false)}
//                     />
//                     <button type='submit' style={{
//                         width: '100%',
//                         padding: '0.75rem',
//                         borderRadius: '40px',
//                         fontSize: '1rem',
//                         fontWeight: 'bold',
//                         color: 'black',
//                         backgroundColor: 'white',
//                         backgroundImage: 'linear-gradient(90deg, #ff55a5 0%, #ff5860 100%)',
//                         cursor: 'pointer',
//                         boxShadow: hoverButton ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
//                     }}
//                         onMouseEnter={() => setHoverButton(true)}
//                         onMouseLeave={() => setHoverButton(false)}
//                     >
//                         {`${isLoading ? "loading..." : (isLogin ? "Login" : "Signup")}`}
//                     </button>
//                     <p style={{
//                         color: 'white',
//                         marginTop: '1rem',
//                         fontSize: '0.9rem',
//                         textAlign: 'center',
//                     }}>
//                         {isLogin ? "New Account?" : "Already have an account?"}
//                         <span onClick={loginHandler} style={{
//                             marginLeft: '0.5rem',
//                             color: '#0071eb',
//                             cursor: 'pointer',
//                             fontWeight: 'bold',
//                             textDecoration: 'underline',
//                         }}>
//                             {isLogin ? "Signup" : "Login"}
//                         </span>
//                     </p>
//                 </div>
//             </form>
//         </div>
//     );
// }

// export default Login;



import React, { useState } from 'react';
import axios from 'axios';
import { API_END_POINT } from '../../utils/constant';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUser } from '../../redux/userSlice';

const Login = () => {
    const [isLogin, setIsLogin] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [hoverFullName, setHoverFullName] = useState(false);
    const [hoverEmail, setHoverEmail] = useState(false);
    const [hoverPassword, setHoverPassword] = useState(false);
    const [hoverButton, setHoverButton] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isLoading = useSelector(store => store.app.isLoading);

    const loginHandler = () => {
        setIsLogin(!isLogin);
    };

    const getInputData = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password.trim() || (!isLogin && !fullName.trim())) {
            toast.error("Please fill in all fields");
            return;
        }

        dispatch(setLoading(true));

        try {
            if (isLogin) {
                const user = {
                    email: email.trim(),
                    password
                };

                const res = await axios.post(
                    `${API_END_POINT}/login`,
                    user,
                    {
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        withCredentials: true
                    }
                );

                if (res.data.success) {
                    dispatch(setUser(res.data.user));
                    toast.success(res.data.message);
                    navigate("/");
                } else {
                    toast.error(res.data.message || "Login failed");
                }

            } else {
                const user = {
                    fullName: fullName.trim(),
                    email: email.trim(),
                    password
                };

                const res = await axios.post(
                    `${API_END_POINT}/register`,
                    user,
                    {
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        withCredentials: true
                    }
                );

                if (res.data.success) {
                    toast.success(res.data.message);
                    setIsLogin(true);
                } else {
                    toast.error(res.data.message || "Registration failed");
                }
            }

            setFullName("");
            setEmail("");
            setPassword("");

        } catch (error) {
            console.error("Authentication Error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to connect to server. Please try again."
            );

        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'url(https://wallpapercave.com/wp/wp10615910.jpg)',
            backgroundSize: 'cover',
        }}>
            <form onSubmit={getInputData} style={{
                display: 'flex',
                flexDirection: 'column',
                width: '25%',
                padding: '3rem',
                borderRadius: '40px',
                backgroundColor: 'rgba(0, 0, 0, 0.95)',
                position: 'relative',
                zIndex: 2,
                alignItems: 'center',
            }}>
                <h1 style={{
                    fontSize: '2rem',
                    marginBottom: '1.5rem',
                    fontWeight: 'bold',
                    color: 'white',
                    textAlign: 'center',
                }}>
                    {isLogin ? "Login" : "Signup"}
                </h1>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%'
                }}>
                    {!isLogin && (
                        <input
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            type="text"
                            placeholder="Fullname"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                marginBottom: '1rem',
                                border: '2px solid #ff5860',
                                borderRadius: '50px',
                                backgroundColor: '#333',
                                color: '#fff',
                                fontSize: '1rem',
                                boxShadow: hoverFullName ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
                            }}
                            onMouseEnter={() => setHoverFullName(true)}
                            onMouseLeave={() => setHoverFullName(false)}
                        />
                    )}

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="Email"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            marginBottom: '1rem',
                            border: '2px solid #ff5860',
                            borderRadius: '50px',
                            backgroundColor: '#333',
                            color: '#fff',
                            fontSize: '1rem',
                            boxShadow: hoverEmail ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
                        }}
                        onMouseEnter={() => setHoverEmail(true)}
                        onMouseLeave={() => setHoverEmail(false)}
                    />

                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        placeholder="Password"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            marginBottom: '1rem',
                            border: '2px solid #ff5860',
                            borderRadius: '50px',
                            backgroundColor: '#333',
                            color: '#fff',
                            fontSize: '1rem',
                            boxShadow: hoverPassword ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
                        }}
                        onMouseEnter={() => setHoverPassword(true)}
                        onMouseLeave={() => setHoverPassword(false)}
                    />

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '40px',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            color: 'black',
                            backgroundColor: 'white',
                            backgroundImage: 'linear-gradient(90deg, #ff55a5 0%, #ff5860 100%)',
                            cursor: 'pointer',
                            boxShadow: hoverButton ? '0 0 20px 0 rgb(255 90 96 / 90%)' : 'none',
                        }}
                        onMouseEnter={() => setHoverButton(true)}
                        onMouseLeave={() => setHoverButton(false)}
                    >
                        {isLoading ? "Loading..." : (isLogin ? "Login" : "Signup")}
                    </button>

                    <p style={{
                        color: 'white',
                        marginTop: '1rem',
                        fontSize: '0.9rem',
                        textAlign: 'center',
                    }}>
                        {isLogin ? "New Account?" : "Already have an account?"}

                        <span
                            onClick={loginHandler}
                            style={{
                                marginLeft: '0.5rem',
                                color: '#0071eb',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                textDecoration: 'underline',
                            }}
                        >
                            {isLogin ? "Signup" : "Login"}
                        </span>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default Login;