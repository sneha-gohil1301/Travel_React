import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
    return (
        <div>



            {/* HERO SECTION */}
            <div
                className="text-center text-white d-flex align-items-center justify-content-center"
                style={{
                    height: "70vh",
                    backgroundImage: `url("https://tse2.mm.bing.net/th/id/OIP.W59VDW_q8hHh8yvhBTuDBAHaEJ?w=626&h=351&rs=1&pid=ImgDetMain&o=7&rm=3")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div>
                    <h1 className="fw-bold display-4">Travel Packages</h1>
                    <p className="fs-5 mb-4">Choose Your Perfect Trip</p>

                    <div className="d-flex justify-content-center gap-2">
                        <input
                            type="text"
                            placeholder="Enter location..."
                            className="form-control w-25"
                        />

                        <select className="form-select w-25">
                            <option>Select Category</option>
                            <option>Family</option>
                            <option>Adventure</option>
                            <option>Honeymoon</option>
                        </select>

                        <button className="btn btn-primary px-4">Search</button>
                    </div>
                </div>
            </div>

            {/* FEATURED PROPERTIES SECTION */}
            <div className="container text-center my-5">
                <h3 className="fw-bold">Featured Properties</h3>
                <p className="text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

                <div className="d-flex justify-content-center gap-3 my-3">
                    <button className="btn btn-dark">All Properties</button>
                    <button className="btn btn-outline-dark">For Sale</button>
                    <button className="btn btn-outline-dark">For Rent</button>
                </div>
            </div>

            {/* DESTINATION CARDS */}
            <div className="container">
                <div className="row g-4">

                    {[
                        {
                            img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                            title: "Thailand",
                            days: "9-days trip",
                            price: "$695,000",
                        },
                        {
                            img: "https://tse3.mm.bing.net/th/id/OIP.qUoOfVvMpKIZhWZQNvo52gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
                            title: "Greece",
                            days: "7-days trip",
                            price: "$458,000",
                        },
                        {
                            img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
                            title: "France",
                            days: "19-days trip",
                            price: "$568,000",
                        },
                        {
                            img: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9",
                            title: "Italy",
                            days: "18-days trip",
                            price: "$802,000",
                        },
                        {
                            img: "https://images.unsplash.com/photo-1488747279002-c8523379faaa",
                            title: "London",
                            days: "20-days trip",
                            price: "$795,000",
                        },
                        {
                            img: "https://tse4.mm.bing.net/th/id/OIP.uyGh0JVbCbalM9naiHumQgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
                            title: "Israel",
                            days: "20-days trip",
                            price: "$870,000",
                        },
                    ].map((place, index) => (
                        <div className="col-md-4" key={index}>
                            <div className="card shadow-sm">
                                <img src={place.img} className="card-img-top" height="250px" alt="" />

                                <div className="card-body">
                                    <h5 className="card-title">{place.title}</h5>
                                    <p className="text-muted">{place.days}</p>
                                    <p className="fw-bold text-success">{place.price}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

        </div>
    );
};

export default Home;
