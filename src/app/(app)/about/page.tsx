import type { Metadata } from 'next'
import { AboutScreen } from '@web/screens/about-screen'

export const metadata: Metadata = { title: 'About' }

const AboutPage = () => <AboutScreen />

export default AboutPage
