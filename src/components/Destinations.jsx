import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const FullPage = () => {
    const places = [

        {
            img: "https://th.bing.com/th/id/OIP.liE6uTHVN4DLRcpAcflFdQHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Australia",
            text: "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer."
        },
        {
            img: "https://tse2.mm.bing.net/th/id/OIP.NhRTLXeHKV3qYnuMpabnnAHaD_?rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "America",
            text: "This card has supporting text below as a natural lead-in to additional content."
        },
        {
            img: "https://www.swissrailways.com/assets/head_jcr2cb_c_scale_w_985-sqrz8xYe.webp",
            title: "Switzerland",
            text: "This is a wider card with supporting text below as a natural lead-in to additional content. It has even longer content than the first."
        },
        {
            img: "https://tse2.mm.bing.net/th/id/OIP.n72WWOwm6fnzvLhyMCeNGQHaFj?w=2560&h=1920&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Lakshdeep",
            text: "This is a wider card with supporting text below as a natural lead-in to additional content."
        },
        {
            img: "https://th.bing.com/th/id/OIP.TjEnUlia9vTaPWzyji-XdQHaEo?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Paris",
            text: "This card has supporting text below as a natural lead-in to additional content."
        },
        {
            img: "https://th.bing.com/th/id/OIP.aEdILg9xQ3EO40U7lr5MNwHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Netherlands",
            text: "This is a wider card with supporting text below as a natural lead-in to additional content. It has even longer content."
        },
    ];

    return (
        <>


            {/* ---------------- POPULAR LOCATIONS ---------------- */}
            <div className="container my-5 pt-4">
                <h2 className="text-center fw-bold mb-2">Popular locations</h2>
                <p className="text-center text-muted mb-4">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis labore ipsum natus quae, dolor aliquam!
                </p>

                <div className="row g-4">
                    {places.map((place, idx) => (
                        <div key={idx} className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src={place.img} className="card-img-top" alt={place.title} />
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">{place.title}</h5>
                                    <p className="card-text text-muted">{place.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ---------------- CONTACT SECTION ---------------- */}
            <div className="container my-5">
                <h3 className="fw-bold mb-4">Get in touch</h3>

                <div className="row g-4">
                    <div className="col-md-6">
                        <div className="p-3 border rounded shadow-sm">
                            <h5 className="fw-bold mb-3">Our Location</h5>
                            <img
                                src="https://www.launchknowledge.com/wp-content/uploads/2018/06/Show-Me-A-Map-Of-My-Location-How-to-With-Google-Maps.jpg"
                                alt="map"
                                className="w-100"
                                style={{ borderRadius: "10px" }}
                            />
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="p-3 border rounded shadow-sm">
                            <h5 className="fw-bold mb-3">Contact Information</h5>
                            <p><strong>Address:</strong> Travel, Ahmedabad,380001,India</p>
                            <p><strong>Email:</strong> travel@gmail.com</p>
                            <p><strong>Phone:</strong> +91 6352949292</p>
                            <p><strong>Hours:</strong> Mon–Sat, 8am–5pm</p>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
};

export default FullPage;
