import Image from 'next/image'
import Link from 'next/link'
import MyhtraLogo from '@public/svgs/Logo.svg'
import { ThemeSwitch } from '@components/ui/ThemeSwitch/ThemeSwitch'

import styles from './Navbar.module.css'

export const Navbar = () => (
  <div className={styles.navbarContainer}>
    <nav className={styles.navbar}>
      <Link href="/">
        <Image alt="Myhtra Logo" src={MyhtraLogo} width={44} height={56} />
      </Link>
      <div className={styles.navbarRight}>
        <ThemeSwitch />
      </div>
    </nav>
  </div>
)
