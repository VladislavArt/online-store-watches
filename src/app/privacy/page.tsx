import { PrivacyPage } from '@/views/privacy'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | WWWATCHER',
  description:
    'Personal data processing policy and terms of service for WWWATCHER'
}

export default function Privacy() {
  return <PrivacyPage />
}
