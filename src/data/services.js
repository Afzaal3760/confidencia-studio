import interviewImg from '../assets/service-interview.png'
import laptopImg from '../assets/service-laptop.png'
import purposeImg from '../assets/service-purpose.png'

const services = [
  {
    id: 'job-readiness',
    title: 'Job readiness and Mastering interview skills',
    description:
      'Engaging sessions designed to mastering interviews through mock sessions, body language coaching and communication skills to boost confidence and employability.',
    image: interviewImg,
    imageAlt: 'Interview coaching session at a desk with laptops',
    serviceValue: 'Job Readiness and Mastering Interview Skills',
    ariaLabel: 'Book a consultation for job readiness and interview skills',
  },
  {
    id: 'dare-to-grow',
    title: 'Dare to Grow ~ Life Outside the Comfort Zone',
    description:
      'Sessions aimed at inspiring young individuals to step beyond their limitations, overcome self-doubt, and cultivate a growth oriented, resilient mindset.',
    image: laptopImg,
    imageAlt: 'Laptop, notebook and coffee on a desk',
    serviceValue: 'Dare to Grow ~ Life Outside the Comfort Zone',
    ariaLabel: 'Book a consultation for Dare to Grow',
  },
  {
    id: 'purpose-driven-life',
    title: 'Leading a purpose-driven and meaningful life',
    description:
      'Reflective, heart-led discussions that help women and seniors rediscover personal purpose, nurture self-worth, and lead more joyful, meaningful lives beyond routine responsibilities.',
    image: purposeImg,
    imageAlt: 'Two people in a purpose-driven coaching discussion',
    serviceValue: 'Leading a Purpose-Driven and Meaningful Life',
    ariaLabel: 'Book a consultation for purpose-driven life coaching',
  },
]

export default services
