function Hero() {
  return (
    <>
      <div className="hero">
        <div className="hero-image">
          <img
            src="https://images.pexels.com/photos/4253060/pexels-photo-4253060.jpeg?w=1260&h=750&dpr=2"
            alt="wallpaper"
          />
        </div>
        <div className="hero-section">
          <div className="top">MERN STACK CLASS</div>
          <div className="middle">
            MERN Stack is a full-stack web development framework that uses
            MongoDB, Express.js, React.js, and Node.js to build scalable,
            dynamic, and high-performance web applications using JavaScript
            across both the frontend and backend.
          </div>
          <div className="bottom">
            <div>Class</div>
            <div>Date</div>
            <div>Time</div>
          </div>
        </div>
      </div>

      <div className="sub-section">
        <div className="card">
          <div className="">
            <img
              src="https://images.pexels.com/photos/30004058/pexels-photo-30004058.jpeg"
              alt="photo"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
