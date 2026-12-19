<script setup lang="ts">
import { ZERYA } from '~~/content/organization'
import { setFavicon } from '~/utils/setFavicon'

useOgImage()

useSchemaOrg([
  defineWebSite({
    // Pinned, otherwise the Event organizer on the landing page is picked as the publisher
    publisher: { '@id': '#identity' },
    creator: {
      '@type': 'Organization',
      '@id': ZERYA.schemaId,
      'name': ZERYA.name,
      'url': ZERYA.url,
    },
  }),
])

onMounted(() => {
  setFavicon()
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="var(--ui-primary)" :height="2" />

  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
