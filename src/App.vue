<template>
  <div class="portal-page">
    <div class="portal-inner">
      <ProfileHeader :profile="profile" :links="socialLinks" />

      <main class="apps-section" aria-label="Applications">
        <div class="apps-grid">
          <AppCard v-for="app in apps" :key="app.id" :app="app" />

          <div class="more-card" aria-label="More applications coming soon">
            <span class="more-text">+ More apps soon</span>
          </div>
        </div>
      </main>
    </div>

    <footer class="portal-footer">
      <p>
        Copyright © {{ currentYear }} {{ profile.fullName }}. All rights
        reserved.
      </p>
    </footer>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import ProfileHeader from "./components/ProfileHeader.vue";
import AppCard from "./components/AppCard.vue";
import { PORTAL_APPS, PROFILE, SOCIAL_LINKS } from "./data/apps";

export default defineComponent({
  name: "App",
  components: {
    ProfileHeader,
    AppCard,
  },
  setup() {
    const currentYear = new Date().getFullYear();

    return {
      apps: PORTAL_APPS,
      profile: PROFILE,
      socialLinks: SOCIAL_LINKS,
      currentYear,
    };
  },
});
</script>

<style lang="scss">
@import "./assets/base.css";

.portal-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 64px 24px 32px;
}

.portal-inner {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.apps-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.more-card {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 196px;
  padding: 24px;
  border-radius: var(--radius-md);
  border: 1.5px dashed var(--border-hover);
  background-color: rgba(241, 245, 249, 0.55);
  color: var(--ink-muted);
  font-size: 14px;
  font-weight: 600;
}

.portal-footer {
  width: 100%;
  max-width: 960px;
  margin: 64px auto 0;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  text-align: center;
  font-size: 13px;
  color: var(--ink-muted);
}

@media (max-width: 860px) {
  .apps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .portal-page {
    padding: 28px 18px 28px;
  }

  .portal-inner {
    gap: 24px;
  }

  .apps-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .more-card {
    min-height: 104px;
  }

  .portal-footer {
    margin-top: 44px;
  }
}
</style>
