import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../sections/Footer/Footer';
import './LegalPages.scss';
import CLINIC from '../config/clinic';

const TermsOfUse = () => {
    return (
        <>
            <Navbar />
            <section className='legal-header'>
                <div className="container">
                    <div className="legal-title">
                        <h1>Terms of Use</h1>
                    </div>
                </div>
            </section>
            <section className='legal-section'>
                <div className="container">
                    <div className="legal-content">
                        <div className="legal-text">
                            <h2>Introduction</h2>
                            <p>
                                Welcome to Smile Connect Dental. By accessing or using this website, you agree to be bound by these Terms of Use. 
                                If you do not agree to these terms, please do not use our website. Smile Connect Dental reserves the right to 
                                modify these terms at any time without prior notice.
                            </p>

                            <h2>Use of Website</h2>
                            <p>
                                This website is provided for informational purposes only. The content on this website is intended to provide 
                                general information about our dental services and does not constitute professional dental or medical advice.
                            </p>
                            <p>
                                Information provided on this website should not be relied upon as a substitute for professional dental or 
                                medical consultation. Always consult with a qualified dental professional regarding your specific dental 
                                concerns and treatment options.
                            </p>
                            <p>
                                You agree to use this website only for lawful purposes and in a way that does not infringe upon the rights 
                                of others or restrict their use and enjoyment of the website.
                            </p>

                            <h2>Appointments & Communication</h2>
                            <p>
                                Appointment requests submitted through our website or contact forms do not guarantee confirmed appointments. 
                                A confirmed appointment is only established when our clinic staff contacts you directly to confirm.
                            </p>
                            <p>
                                Smile Connect Dental reserves the right to respond, reschedule, or decline appointment requests at our sole 
                                discretion. We will make reasonable efforts to accommodate appointment preferences, but scheduling is subject 
                                to availability.
                            </p>
                            <p>
                                Emergency requests will be prioritized based on clinical urgency as determined by our professional staff. 
                                If you are experiencing a dental emergency, please contact us immediately by phone.
                            </p>

                            <h2>Intellectual Property Rights</h2>
                            <p>
                                All content on this website, including but not limited to text, graphics, logos, images, videos, and branding 
                                materials, is the exclusive property of Smile Connect Dental or its content suppliers and is protected by 
                                international copyright and intellectual property laws.
                            </p>
                            <p>
                                You may view and print pages from the website for personal, non-commercial use only. You may not copy, 
                                reproduce, modify, distribute, republish, or transmit any content without express written permission from 
                                Smile Connect Dental.
                            </p>

                            <h2>Limitation of Liability</h2>
                            <p>
                                TO THE FULLEST EXTENT PERMITTED BY LAW, SMILE CONNECT DENTAL SHALL NOT BE LIABLE FOR ANY DAMAGES, LOSSES, 
                                OR INJURIES ARISING FROM YOUR USE OF THIS WEBSITE OR YOUR RELIANCE ON INFORMATION PROVIDED HEREIN.
                            </p>
                            <p>
                                This includes but is not limited to direct, indirect, incidental, consequential, or punitive damages, even 
                                if Smile Connect Dental has been advised of the possibility of such damages.
                            </p>

                            <h2>Third-Party Links</h2>
                            <p>
                                This website may contain links to external websites. We do not endorse or assume responsibility for the 
                                content, accuracy, or practices of external websites. Your use of external websites is governed by their 
                                own terms and policies.
                            </p>
                            <p>
                                Smile Connect Dental is not liable for any loss or damage arising from your access to or use of external 
                                websites or any content provided on those websites.
                            </p>

                            <h2>Changes to Terms</h2>
                            <p>
                                Smile Connect Dental reserves the right to update, modify, or change these Terms of Use at any time without 
                                prior notice. Continued use of the website following any changes constitutes your acceptance of the new terms.
                            </p>

                            <h2>Contact Information</h2>
                            <p>
                                If you have questions about these Terms of Use, please contact us:
                            </p>
                            <ul>
                                <li><strong>Email:</strong> {CLINIC.email}</li>
                                <li><strong>Phone:</strong> {CLINIC.phone.display}</li>
                                <li><strong>Address:</strong> {CLINIC.address}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default TermsOfUse;
