import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../sections/Footer/Footer';
import './LegalPages.scss';
import CLINIC from '../config/clinic';

const PrivacyPolicy = () => {
    return (
        <>
            <Navbar />
            <section className='legal-header'>
                <div className="container">
                    <div className="legal-title">
                        <h1>Privacy Policy</h1>
                    </div>
                </div>
            </section>
            <section className='legal-section'>
                <div className="container">
                    <div className="legal-content">
                        <div className="legal-text">
                            <h2>Introduction</h2>
                            <p>
                                Smile Connect Dental is committed to protecting your privacy. This Privacy Policy explains how we collect, 
                                use, and protect your personal information when you interact with our website and services.
                            </p>

                            <h2>Information We Collect</h2>
                            <p>
                                We may collect personal information that you voluntarily provide to us, including:
                            </p>
                            <ul>
                                <li>Your name, email address, and phone number</li>
                                <li>Mailing address and location information</li>
                                <li>Appointment requests and scheduling information</li>
                                <li>Dental health information shared through contact forms or consultations</li>
                                <li>Payment information for services rendered</li>
                                <li>Any other information you choose to provide</li>
                            </ul>
                            <p>
                                When you visit our website, we may also collect technical information automatically, such as:
                            </p>
                            <ul>
                                <li>Your IP address and browser type</li>
                                <li>Pages visited and time spent on each page</li>
                                <li>Referral source and website navigation patterns</li>
                                <li>Device type and operating system</li>
                            </ul>

                            <h2>How We Use Your Information</h2>
                            <p>
                                We use the information we collect for legitimate business purposes, including:
                            </p>
                            <ul>
                                <li>Responding to your inquiries and requests</li>
                                <li>Scheduling, confirming, and managing your dental appointments</li>
                                <li>Providing you with dental care and treatment</li>
                                <li>Improving our website, services, and patient experience</li>
                                <li>Sending appointment reminders and follow-up communications</li>
                                <li>Fulfilling legal and regulatory obligations</li>
                                <li>Analyzing website usage to enhance functionality and security</li>
                            </ul>

                            <h2>Data Protection & Security</h2>
                            <p>
                                Smile Connect Dental implements reasonable administrative, technical, and physical safeguards to protect 
                                your personal information against unauthorized access, alteration, disclosure, or destruction.
                            </p>
                            <p>
                                However, no security system is impenetrable. While we strive to protect your information using industry-standard 
                                security measures, we cannot guarantee absolute security. You transmit information at your own risk, and we 
                                encourage you to use strong passwords and secure internet connections when accessing our website.
                            </p>

                            <h2>Sharing of Information</h2>
                            <p>
                                Smile Connect Dental does not sell, rent, or trade your personal information to third parties for marketing purposes.
                            </p>
                            <p>
                                We may share your information only in the following circumstances:
                            </p>
                            <ul>
                                <li>With healthcare providers and specialists involved in your care, as necessary</li>
                                <li>With dental laboratories or vendors required to provide services to you</li>
                                <li>When legally required by law, court order, or government agency</li>
                                <li>To protect our legal rights or prevent fraud and security violations</li>
                                <li>In the event of a merger, acquisition, or business restructuring</li>
                            </ul>

                            <h2>Cookies & Website Analytics</h2>
                            <p>
                                Our website uses cookies and similar tracking technologies to enhance your browsing experience. Cookies are 
                                small data files stored on your device that help us remember your preferences and analyze website usage patterns.
                            </p>
                            <p>
                                You can control cookie settings through your browser preferences. However, disabling cookies may affect the 
                                functionality of certain website features. We use analytics tools to understand how visitors interact with our 
                                website to improve service quality.
                            </p>

                            <h2>Third-Party Services</h2>
                            <p>
                                Our website may use third-party services for website hosting, analytics, form management, and other business 
                                functions. These third-party providers have their own privacy policies and may collect information as part of 
                                providing services to us.
                            </p>
                            <p>
                                We encourage you to review the privacy policies of any third-party services used on our website. Smile Connect 
                                Dental is not responsible for the privacy practices of third-party providers.
                            </p>

                            <h2>Children's Privacy</h2>
                            <p>
                                Our website and services are not intended for children under the age of 13. We do not knowingly collect personal 
                                information from children under 13. If we become aware that we have inadvertently collected information from a 
                                child under 13, we will take appropriate steps to delete such information promptly.
                            </p>
                            <p>
                                Parents or guardians who believe we have collected information from a child under 13 are encouraged to contact us 
                                immediately.
                            </p>

                            <h2>Policy Updates</h2>
                            <p>
                                Smile Connect Dental may update this Privacy Policy periodically to reflect changes in our practices, technology, 
                                or applicable laws. We will notify you of significant changes by updating the "Last Updated" date at the top of 
                                this policy.
                            </p>
                            <p>
                                Continued use of our website and services following any policy updates constitutes your acceptance of the revised 
                                Privacy Policy.
                            </p>

                            <h2>Your Rights & Choices</h2>
                            <p>
                                You have the right to:
                            </p>
                            <ul>
                                <li>Access the personal information we hold about you</li>
                                <li>Request correction of inaccurate information</li>
                                <li>Request deletion of your information (subject to legal requirements)</li>
                                <li>Opt out of non-essential communications</li>
                                <li>Withdraw consent at any time</li>
                            </ul>

                            <h2>Contact Information</h2>
                            <p>
                                If you have questions about this Privacy Policy, wish to access your personal information, or have privacy concerns, 
                                please contact us:
                            </p>
                            <ul>
                                <li><strong>Email:</strong> {CLINIC.email}</li>
                                <li><strong>Phone:</strong> {CLINIC.phone.display}</li>
                                <li><strong>Address:</strong> {CLINIC.address}</li>
                            </ul>
                            <p>
                                We will respond to your inquiries within a reasonable timeframe and make reasonable efforts to address your 
                                privacy concerns.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default PrivacyPolicy;
