import { IoWoman } from 'react-icons/io5';
import { FaPhone } from 'react-icons/fa6';
import { FaLocationDot } from 'react-icons/fa6';


function Contact() {
    return (
        <div>
            <div className="contactHeader">
                <h2 className="aboutus">Contact Us</h2>
                <h3 className='remarks'>Any Questions or Remarks? Just write us a Message!</h3>
            </div>
            <div className="details">
                <div>
                    <label>Email</label><br></br>
                    <input className="mailButton" type="text" placeholder="Enter a valid Email address" name="Email" />
                </div>
                <div>
                    <label>Name</label><br></br>
                    <input className="mailButton" type="text" placeholder="Enter your name" name="Name" />
                </div>

            </div>
            <div className="mainSubmit">
                <button className="submit" type="submit">Submit</button>
            </div>
            <br />
            <br />
            <div className = "relative">
                <div className="contactFoot">
                    <div className='woman'>
                        <IoWoman />
                        <h3>ABOUT OUR KITCHEN</h3>
                        <p>Running Guide<br></br>
                            Workouts</p>
                    </div>
                    <div className='woman'>
                        <FaPhone />
                        <h3>PHONE (LANDLINE)</h3>
                        <p>+912 3 345 3222</p>
                        <p>+912 4 344 3314</p>
                    </div>
                    <div className='woman'>
                        <FaLocationDot />
                        <h3>OUR OFFICE LOCATION</h3>
                        <p>Our recipes kitchen company <br></br>
                            The Courtyard, AI Quoz 1, Colorado, USA</p>
                    </div>
                </div>
                <div className='blue'>
                </div>
            </div>
        </div>
    )
}
export default Contact;