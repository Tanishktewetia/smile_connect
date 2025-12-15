import { faShield, faFileInvoiceDollar, faClinicMedical, faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const featuresData = [
    {
        'icon': <FontAwesomeIcon icon={faShield} />,
        'title': 'Safety first',
        'description': 'We prioritize safety with health checks and more'
    },
    {
        'icon': <FontAwesomeIcon icon={faFileInvoiceDollar} />,
        'title': 'Insurance accepted',
        'description': 'We\'re in network with major insurers like Delta Dental, Aetna, and Cigna.'
    },
    {
        'icon': <FontAwesomeIcon icon={faClinicMedical} />,
        'title': 'Full-service dentistry',
        'description': 'Our clinic offer a full of dental service, from exams to implants and veneers.'
    },
    {
        'icon': <FontAwesomeIcon icon={faHeart} />,
        'title': 'No judgment ever',
        'description': 'From floss bosses to sweet tooths, every mouth is welcome.'
    }
]

export default featuresData;
