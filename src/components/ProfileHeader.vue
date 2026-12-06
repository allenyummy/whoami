<template>
  <section id="about" class="about-section" aria-label="關於與聯繫">
    <div class="about-inner">
      <div class="about-card">
        <div class="about-identity">
          <div class="avatar-ring">
            <img
              :src="avatarSrc"
              :alt="profile.fullName"
              class="avatar-img"
              width="84"
              height="84"
            />
          </div>

          <div class="profile-meta">
            <h2 class="profile-name">有想法想快速做成產品？來聊聊</h2>
            <p class="profile-role">
              {{ profile.fullName }} · {{ profile.role }}
            </p>
            <p class="profile-bio">{{ profile.bioZh }}</p>
            <p class="profile-bio-en">{{ profile.bio }}</p>
          </div>
        </div>

        <div class="about-actions">
          <a
            :href="profile.contactUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-btn"
          >
            <span>寄信洽詢訂閱合作</span>
            <AppMark name="arrow-right" :size="16" />
          </a>

          <nav class="social-row" aria-label="社群連結">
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
      </div>
    </div>
  </section>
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
        role: string;
        bio: string;
        bioZh: string;
        avatarFile: string;
        homeUrl: string;
        contactUrl: string;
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
.about-section {
  padding: clamp(56px, 7vw, 92px) 0 clamp(32px, 5vw, 56px);
}

.about-inner {
  width: 100%;
  max-width: calc(var(--maxw) + var(--gutter) * 2);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

.about-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 36px;
  padding: clamp(28px, 4vw, 44px);
  border-radius: var(--radius-lg);
  background-color: var(--ink);
  color: #f8fafc;
}

.about-identity {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  max-width: 640px;
}

.avatar-ring {
  flex-shrink: 0;
  width: 84px;
  height: 84px;
  padding: 3px;
  border-radius: var(--radius-full);
  background-color: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.24);
  overflow: hidden;
}

.avatar-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-full);
  background-color: #ffffff;
}

.profile-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.profile-name {
  font-size: clamp(22px, 2.6vw, 28px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: #ffffff;
  text-wrap: balance;
}

.profile-role {
  font-size: 13.5px;
  font-weight: 600;
  color: #7dd3fc;
}

.profile-bio {
  font-size: 15px;
  line-height: 1.65;
  color: #cbd5e1;
  margin-top: 2px;
}

.profile-bio-en {
  font-size: 13.5px;
  line-height: 1.5;
  color: #94a3b8;
}

.about-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 16px;
  flex-shrink: 0;
}

.contact-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 24px;
  border-radius: var(--radius-full);
  background-color: var(--accent);
  color: var(--accent-text);
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  transition: background-color 0.18s ease, box-shadow 0.18s ease,
    transform 0.18s var(--ease);
}

.contact-btn:hover {
  background-color: var(--accent-hover);
  box-shadow: var(--shadow-accent);
  transform: translateY(-1px);
}

.social-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  color: #cbd5e1;
  background-color: rgba(255, 255, 255, 0.08);
  transition: color 0.16s ease, background-color 0.16s ease;
}

.social-btn:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.18);
}

@media (max-width: 860px) {
  .about-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .about-actions {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
  }
}

@media (max-width: 600px) {
  .about-identity {
    flex-direction: column;
    gap: 16px;
  }

  .avatar-ring {
    width: 72px;
    height: 72px;
  }

  .contact-btn {
    width: 100%;
  }

  .social-btn {
    width: 42px;
    height: 42px;
  }
}
</style>
