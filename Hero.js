import React from "react";

function Hero() {
    const handleEventclick = () =>{
        alert ("Hello this is swapna")
    }
    return (
        <section id="hero" className="hero">
            <h1>Hello, I'm <span className="highlight">swapna</span> 👋</h1>
            <button onClick={handleEventclick}>sayHello</button>
            <p> Full Stack Developer | Problem Solver</p>
        </section>
    );
}

export default Hero;