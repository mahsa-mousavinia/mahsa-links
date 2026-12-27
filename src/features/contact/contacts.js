import LinkedInIcon from '../../shared/icons/LinkedInIcon'
import PhoneIcon from '../../shared/icons/PhoneIcon'
import EmailIcon from '../../shared/icons/EmailIcon'
import GitHubIcon from '../../shared/icons/GitHubIcon'

const username = 'mahsa-mousavinia'
const phone = '+98 911 743 6194'
const email = 'mahsamousavi47@gmail.com'

export const contacts = [
  {
    label: 'LinkedIn',
    detail: 'in/' + username,
    href: 'https://www.linkedin.com/in/' + username,
    Icon: LinkedInIcon,
  },
  {
    label: 'GitHub',
    detail: '@' + username,
    href: 'https://github.com/' + username,
    Icon: GitHubIcon,
  },
  {
    label: 'Email',
    detail: email,
    href: 'mailto:' + email,
    Icon: EmailIcon,
  },
  {
    label: 'Call me',
    detail: phone,
    href: 'tel:' + phone.replaceAll(' ', ''),
    Icon: PhoneIcon,
  },
]
