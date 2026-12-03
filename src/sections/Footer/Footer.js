import React from 'react';
import logo from '../../assets/footer_logo.png';
import './Footer.scss';
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';
import CLINIC from '../../config/clinic';

const Footer = () => {

    const footerMenu = [
        {
            'name' : 'About Us',
            'link' : '/about'
        },
        {
            'name' : 'Dental Services',
            'link' : '/services'
        },
        {
            'name' : 'Dentist',
            'link' : '/about#team'
        },
        {
            'name' : 'Blogs',
            'link' : '/blogs'
        },
        {
            'name' : 'FAQs',
            'link' : '/about#faq'
        }
    ];

    const footerContacts = [
        {
            'title': 'Phone',
            'info': CLINIC.phone.display,
            'icon': FaPhoneAlt
        },
        {
            'title': 'Hours',
            'info': CLINIC.hours.weekdays,
            'icon': FaClock
        },
        {
            'title': 'Address',
            'info': CLINIC.address,
            'icon': FaMapMarkerAlt
        }
    ]

    return (
        <footer className='pt-100 pb-70'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-md-5">
                        <div className="footer-logo">
                            <img loading="lazy" decoding="async" src={logo} alt={CLINIC.name} />
                        </div>
                        <p>Smile Connect Dental delivers comprehensive, modern dental care with a patient-first approach. Using advanced technology and proven techniques, we focus on long-term oral health and confident smiles—not quick fixes.</p>

                        <div className="social-logo">
                            <p>Follow us on</p>
                            <ul>
                                <li><a href={CLINIC.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF/></a></li>
                                <li><a href={CLINIC.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter/></a></li>
                                <li><a href={CLINIC.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram/></a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-2">
                        <div className="footer-link">
                            <p>Quick Links</p>
                            <ul>
                                {
                                    footerMenu.map(singleMenu => <li key={singleMenu.name}><Link to={singleMenu.link}>{singleMenu.name}</Link></li>)
                                }
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-5">
                        <div className="footer-contact">
                            <p>Contact & Information</p>

                            {
                                footerContacts.map(footerContact => {
                                    const IconComponent = footerContact.icon;
                                    return  <div className="contact-list" key={footerContact.title}>
                                                <div className="contact-icon">
                                                    <IconComponent />
                                                </div>
                                                <div className="contact-text">
                                                    <p>{footerContact.title}</p>
                                                    <h5>{footerContact.info}</h5>
                                                </div>
                                            </div>
                                })
                            }
                        </div>
                    </div>
                </div>

                <div className="copyright-area">
                    <div className='copy-text'>
                        <p>&copy; {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
                    </div>  
                    <div className='copy-links'>
                        <ul>
                            <li><Link to='/terms-of-use'>Terms of Use</Link></li>
                            <li><Link to='/privacy-policy'>Privacy Policy</Link></li>
                        </ul>
                    </div>                          
                </div>
            </div>
        </footer>
    );
};

export default Footer;