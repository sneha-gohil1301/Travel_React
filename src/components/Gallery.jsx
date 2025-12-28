import React from "react";


/*
  Replace the placeholder image URLs with your own images or local imports.
*/

const POSTS = [
  {
    id: 1,
    title: "Post 1 Headline",
    date: "06 Jan 2025",
    comments: 12,
    img: "https://picsum.photos/id/1011/800/500"
  },
  {
    id: 2,
    title: "Post 2 Headline",
    date: "12 Feb 2025",
    comments: 8,
    img: "https://picsum.photos/id/1015/800/500"
  },
  {
    id: 3,
    title: "Post 3 Headline",
    date: "23 Mar 2025",
    comments: 6,
    img: "https://picsum.photos/id/1016/800/500"
  }
  
];

export default function Gallery() {
  return (
    <div className="travel-gallery-page">
      {/* HERO */}
    
      <header className="hero-spot position-relative">
        <img
          src="https://plus.unsplash.com/premium_photo-1684407617181-275e50374e95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="hero"
         
          className="w-100 h-50 hero-img"/>
        
        
      </header>

      {/* LATEST TRAVEL NEWS */}
      <main className="container py-5">
        <h2 className="text-center fw-bold mb-4">LATEST TRAVEL</h2>

        <div className="row g-4 justify-content-center">
          {POSTS.map(post => (
            <article className="col-12 col-md-4" key={post.id}>
              <div className="card news-card h-100 shadow-sm">
                <div className="card-img-top-wrapper">
                  <img src={post.img} alt={post.title} className="card-img-top news-img" />
                </div>

                <div className="card-body text-center">
                  <div className="meta small text-muted mb-2">
                    <span>{post.date}</span> &nbsp;•&nbsp; <span>{post.comments} comments</span>
                  </div>
                  <h5 className="card-title mb-2">Kashmir</h5>
                  <p className="card-text small text-muted">Short excerpt about the post to entice the reader. Keep it clean and simple.</p>
                </div>

                <div className="card-footer bg-white border-0 text-center pb-3">
                  <button className="btn btn-outline-primary btn-sm">Read More</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-4 small text-muted">Pagegen Bot • Travel</div>
      </main>

      <footer className="text-center py-4 text-muted">© {new Date().getFullYear()} Your Travel Brand</footer>
    </div>
  );
}