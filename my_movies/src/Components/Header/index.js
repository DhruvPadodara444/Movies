import React from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from "react-router-dom";
import { setUser } from "../../redux/userSlice";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";
import { API_END_POINT } from "../../utils/constant";


const HeaderComponents = () => {
    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${API_END_POINT}/logout`);
            if (res.data.success) {
                toast.success(res.data.message);
            }
            dispatch(setUser(null));
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    }
    const navData = [
        { name: 'Home', link: '/' },
        { name: 'Movies', link: '/movies' },
        { name: 'TV Series', link: '/series' },
        { name: 'Search', link: '/search' },
    ]
    const user = useSelector((store) => store.app.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <header className="header">
            <Navbar bg="dark" expand="lg">
                <Container>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav className='me-auto my-2 my-lg-0'
                            style={{ maxHeight: '100px' }}
                            navbarScroll>
                            {
                                navData.map((item) => (
                                    <Nav key={item.name}>
                                        <Link to={item.link}>
                                            {item.name}
                                        </Link>
                                    </Nav>
                                ))
                            }
                        </Nav>
                        <div >
                            {
                                user && (
                                    <div className='flex items-center'>
                                        <h1 className='text-lg font-medium text-white'>{user.fullName}</h1>
                                        <div className='ml-4'>
                                            <button onClick={logoutHandler} style={{
                                                backgroundImage: 'linear-gradient(90deg, #ff55a5 0%, #ff5860 100%)',
                                                fontSize:'20px',
                                                fontWeight:'bolder',
                                                color:'black',
                                                borderRadius:'10px',
                                                padding:'6px',
                                            }}>Logout</button>
                                        </div>
                                    </div>
                                )
                            }
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

        </header>
    );
}

export default HeaderComponents;