// One place for the clinic's public contact details, so the header, hero,
// footer, contact page and legal pages always show the same information.
//
// TODO(owner): these are placeholder values. Replace them with the clinic's
// real phone number, email and address before launch.

const whatsappFromEnv = (process.env.REACT_APP_WHATSAPP_PHONE || '').replace(/\D/g, '');

const CLINIC = {
    name: 'Smile Connect Dental',
    phone: {
        display: '+91 12345 67890',
        href: 'tel:+911234567890',
    },
    email: 'info@smileconnect.com',
    hours: {
        short: 'Mon–Sat 10:00 AM – 8:30 PM · Sun 1:00 PM – 8:00 PM',
        weekdays: 'Mon–Sat: 10:00 AM – 8:30 PM',
        sunday: 'Sun: 1:00 PM – 8:00 PM',
    },
    address: '123 Dental Street, Connaught Place, New Delhi 110001, India',
    whatsapp: whatsappFromEnv || '919258439886',
    social: {
        facebook: 'https://www.facebook.com',
        twitter: 'https://www.twitter.com',
        instagram: 'https://www.instagram.com',
    },
};

export default CLINIC;
