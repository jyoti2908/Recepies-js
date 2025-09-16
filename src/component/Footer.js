import { FaFacebook } from 'react-icons/fa';
import { FaFacebookMessenger } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';
function Footer() {
    return (
        <div className="mainFooter">
            <div className="iconFooter">
                <h2 className="follow">Follow on</h2>
                <div className='lastIcons'>
                <span className='icon'> <FaFacebook/> </span>
                <span className='icon'> <FaFacebookMessenger/></span>
               <span className='icon'>  <FaEnvelope/></span>
                <span className='icon'> <FaLinkedin/></span>
                </div>
                <h3 className="certified">© 2025 All Rights Reserved. Design by Jyoti Patel</h3>
            </div>
        </div>
    )
}
export default Footer;