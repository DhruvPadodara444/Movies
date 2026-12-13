// import React, { useState, useEffect } from 'react';
// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';
// import axios from 'axios';
// import CardMoviesComponents from '../../Components/CardMovies';
// import PaginationComponent from '../../Components/Pagination';
// import { useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// // import HeaderComponents from '../../Components/Header';

// const HomeContainer = () => {
//     const user = useSelector(store => store.app.user);
//     const navigate = useNavigate();

//     useEffect(() => {
//         if (!user) {
//             navigate("/");
//         }
//     }, []);
//     const [content, setContent] = useState([]);
//     const [pageno, setPageno] = useState(1);
//     const [paginationno, setPaginationno] = useState(0);
//     const API_KEY = process.env.REACT_APP_NOT_SECRET_CODE;
//     const GetDataTranding = async () => {
//         const { data } = await axios.get(`https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}&page=${pageno}`);

//         //set data
//         setContent(data.results);
//         setPaginationno(data.total_pages);
//         console.log('data', data);
//     }
//     useEffect(() => {
//         GetDataTranding();
//     }, [])
//     useEffect(() => {
//         console.log('Trending Component didupdate mount');
//         GetDataTranding();
//         //eslint-disable-next-line
//     }, [pageno])
//     const handleClick = (number) => {
//         setPageno(number);
//     }
//     return (
//         <main className='homePage'>
//             <Container>
//                 <Row>
//                     <Col className='col-12'>
//                         <section>
//                             <h1 className='txtCenter'>TOP TRANDING </h1>
//                             <h3 className='txtCenter'>TV SERIES AND MOVIES</h3>
//                         </section>
//                     </Col>
//                     {
//                         content && content.length > 0 ? content.map((item) => {
//                             return (
//                                 <CardMoviesComponents key={item.id} data={item} mediatype="tv" />
//                             )
//                         }) : 'Loading Content...'
//                     }
//                     {
//                         paginationno && paginationno > 1 ? <PaginationComponent maxnum={paginationno} activenum={pageno} handleClick={handleClick} /> : ''
//                     }
//                 </Row>
//             </Container>
//             <div >
//                 {/* <HeaderComponents /> */}

//                 <div>
                   
//                 </div>
//             </div>
//         </main>
//     )
// }
// export default HomeContainer;





import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import axios from 'axios';
import CardMoviesComponents from '../../Components/CardMovies';
import PaginationComponent from '../../Components/Pagination';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const HomeContainer = () => {
    const user = useSelector(store => store.app.user);
    const navigate = useNavigate();

    const [content, setContent] = useState([]);
    const [pageno, setPageno] = useState(1);
    const [paginationno, setPaginationno] = useState(0);

    const API_KEY = process.env.REACT_APP_NOT_SECRET_CODE;

    // Check user authentication
    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    }, [user, navigate]);

    // Fetch trending movies and TV shows
    useEffect(() => {

        const GetDataTranding = async () => {
            const { data } = await axios.get(
                `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}&page=${pageno}`
            );

            setContent(data.results);
            setPaginationno(data.total_pages);

            console.log('data', data);
        };

        GetDataTranding();

    }, [pageno, API_KEY]);

    const handleClick = (number) => {
        setPageno(number);
    };

    return (
        <main className='homePage'>
            <Container>
                <Row>
                    <Col className='col-12'>
                        <section>
                            <h1 className='txtCenter'>TOP TRANDING</h1>
                            <h3 className='txtCenter'>TV SERIES AND MOVIES</h3>
                        </section>
                    </Col>

                    {
                        content && content.length > 0
                            ? content.map((item) => {
                                return (
                                    <CardMoviesComponents
                                        key={item.id}
                                        data={item}
                                        mediaType="tv"
                                    />
                                );
                            })
                            : 'Loading Content...'
                    }

                    {
                        paginationno && paginationno > 1
                            ? <PaginationComponent
                                maxnum={paginationno}
                                activenum={pageno}
                                handleClick={handleClick}
                            />
                            : ''
                    }
                </Row>
            </Container>

            <div>
                <div>
                </div>
            </div>
        </main>
    );
};

export default HomeContainer;