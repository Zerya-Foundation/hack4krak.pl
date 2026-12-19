<script setup lang="ts">
import LANDING_CONTENT from '~~/content/landing/page'
import { FOUNDATION, TAGLINE } from '~~/content/organization'

useSeoMeta({
  title: 'Strona Główna',
})

const { event } = LANDING_CONTENT

useSchemaOrg([
  defineEvent({
    name: `${LANDING_CONTENT.title} ${new Date(event.startDate).getFullYear()}`,
    description: TAGLINE.replace('\n', ' '),
    image: '/img/edition-2026/audience.webp',
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: 'EventScheduled',
    eventAttendanceMode: 'OfflineEventAttendanceMode',
    isAccessibleForFree: true,
    location: {
      '@type': 'Place',
      'name': event.venue.name,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': event.venue.streetAddress,
        'postalCode': event.venue.postalCode,
        'addressLocality': event.venue.city,
        'addressCountry': 'PL',
      },
    },
    // No @id here: the schema.org graph merges nodes by @id and folded the foundation into the site identity
    organizer: {
      '@type': 'NGO',
      'name': FOUNDATION.name,
      'url': FOUNDATION.url,
    },
  }),
])

const { proxy } = useScriptUmamiAnalytics()
</script>

<template>
  <HeroSection>
    <template #title>
      {{ LANDING_CONTENT.title }}
    </template>
    <template #content>
      {{ TAGLINE }}
    </template>
    <template #cta>
      <div class="flex flex-wrap items-center justify-center gap-6 lg:justify-start">
        <ElevatedButton
          to="#partnerzy"
          background="var(--ui-primary)"
          class="text-base lg:text-lg"
          @click="proxy.track('partner_cta_click', { location: 'hero' })"
        >
          Zostań partnerem
        </ElevatedButton>
        <ElevatedButton to="#spolecznosc" variant="light" background="var(--ui-primary)" class="text-base lg:text-lg">
          Poznaj nas
        </ElevatedButton>
      </div>
    </template>
  </HeroSection>

  <LandingCommunity />

  <LandingNextEdition />

  <LandingPartnerCall />

  <LandingFinale />

  <!-- The skyline above already closes the page, so the footer sits right under it -->
  <Footer :separator="false" />
</template>
