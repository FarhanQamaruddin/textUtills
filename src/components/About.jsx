import React from 'react'

const About = (props) => {
    return (
        <div className={`container ${props.mode === 'dark' ? 'bg-dark text-light' : 'text-dark'}`}>
            <h1 className='my-3'>About Us</h1>
            <div className="accordion" id="accordionExample">
                <div className={`accordion-item ${props.mode === 'dark' ? 'bg-dark text-light border-secondary' : ''}`}>
                    <h2 className="accordion-header">
                        <button className={`accordion-button collapsed ${props.mode === 'dark' ? 'bg-dark text-light' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            Analyze Your Text
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                        <div className={`accordion-body ${props.mode === 'dark' ? 'bg-dark text-light' : ''}`}>
                            TextUtils gives you the perfect way to analyze your text quickly and efficiently. Whether you want to count words, count characters, or estimate the reading time, this tool provides real-time statistics. It helps you keep track of your content length for essays, social media posts, or professional documents without any hassle.
                        </div>
                    </div>
                </div>
                <div className={`accordion-item ${props.mode === 'dark' ? 'bg-dark text-light border-secondary' : ''}`}>
                    <h2 className="accordion-header">
                        <button className={`accordion-button collapsed ${props.mode === 'dark' ? 'bg-dark text-light' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            Free to Use and Open Source
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className={`accordion-body ${props.mode === 'dark' ? 'bg-dark text-light' : ''}`} >
                            Our platform is completely free with no hidden charges or premium subscriptions. TextUtils is a free character counter tool and word statistics tool utility suitable for writing web content with word/character limits. It works instantly in any modern web browser like Chrome, Firefox, Safari, or Edge without requiring any software installation.
                        </div>
                    </div>
                </div>
                <div className={`accordion-item ${props.mode === 'dark' ? 'bg-dark text-light border-secondary' : ''}`}>
                    <h2 className="accordion-header">
                        <button className={`accordion-button collapsed ${props.mode === 'dark' ? 'bg-dark text-light' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            Browser Compatible
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample ">
                        <div className={`accordion-body ${props.mode === 'dark' ? 'bg-dark text-light' : ''}`} >
                            This web software works perfectly in any web browser. It behaves smoothly on laptops, desktops, and mobile devices alike. Because it is fully responsive and supports both Light and Dark modes, you can comfortably format and analyze your text at any time of the day, on any screen size.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About;
