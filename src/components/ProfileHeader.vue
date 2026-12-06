<template>
  <header class="profile-header">
    <div class="avatar-ring">
      <img
        :src="avatarSrc"
        :alt="profile.fullName"
        class="avatar-img"
        width="76"
        height="76"
      />
    </div>

    <div class="profile-meta">
      <h1 class="profile-name">{{ profile.fullName }}</h1>
      <p class="profile-bio">{{ profile.bio }}</p>

      <nav class="social-row" aria-label="Social links">
        <a
          v-for="link in links"
          :key="link.id"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="social-btn"
          :aria-label="link.label"
          :title="link.label"
        >
          <AppMark :name="link.id" :size="18" />
        </a>
      </nav>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent, computed } from "vue";
import type { PropType } from "vue";
import AppMark from "./AppMark.vue";
import type { SocialLink } from "../data/apps";

export default defineComponent({
  name: "ProfileHeader",
  components: { AppMark },
  props: {
    profile: {
      type: Object as PropType<{
        name: string;
        fullName: string;
        bio: string;
        avatarFile: string;
        homeUrl: string;
      }>,
      required: true,
    },
    links: {
      type: Array as PropType<SocialLink[]>,
      required: true,
    },
  },
  setup(props) {
    const avatarSrc = computed(
      () => `${import.meta.env.BASE_URL}${props.profile.avatarFile}`
    );
    return { avatarSrc };
  },
});
</script>

<style scoped>
.profile-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  max-width: 560px;
  margin: 0 auto;
}

.avatar-ring {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  padding: 2px;
  border-radius: var(--radius-full);
  background-color: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.avatar-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-full);
}

.profile-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.profile-name {
  font-size: 26px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.profile-bio {
  font-size: 15px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--ink-secondary);
  max-width: 40ch;
}

.social-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  color: var(--ink-muted);
  transition: color 0.16s ease, background-color 0.16s ease;
}

.social-btn:hover {
  color: var(--ink);
  background-color: var(--surface-muted);
}

@media (max-width: 600px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }

  .profile-meta {
    align-items: center;
  }

  .social-btn {
    width: 40px;
    height: 40px;
  }
}
</style>
