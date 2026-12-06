<template>
  <header class="site-header">
    <div class="header-inner">
      <a href="#top" class="brand">
        <span class="brand-avatar">
          <img
            :src="avatarSrc"
            :alt="profile.brandName"
            width="32"
            height="32"
          />
        </span>
        <span class="brand-name">{{ profile.brandName }}</span>
      </a>

      <nav class="header-nav" aria-label="主要導覽">
        <a href="#cases" class="nav-link">實作案例</a>
        <a href="#workflow" class="nav-link">訂閱合作</a>
        <a href="#pricing" class="nav-link">方案價格</a>
        <a href="#faq" class="nav-link">常見問題</a>
      </nav>

      <a
        :href="profile.contactUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="header-cta"
      >
        預約聊聊
      </a>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent, computed } from "vue";
import type { PropType } from "vue";

export default defineComponent({
  name: "SiteHeader",
  props: {
    profile: {
      type: Object as PropType<{
        brandName: string;
        name: string;
        avatarFile: string;
        contactUrl: string;
      }>,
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
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background-color: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  width: 100%;
  max-width: calc(var(--maxw) + var(--gutter) * 2);
  margin: 0 auto;
  padding: 0 var(--gutter);
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 17px;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.brand-avatar {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 1px solid var(--border);
  background-color: var(--bg-subtle);
  flex-shrink: 0;
}

.brand-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-secondary);
  transition: color 0.16s ease;
}

.nav-link:hover {
  color: var(--accent);
}

.header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 38px;
  padding: 0 18px;
  border-radius: var(--radius-full);
  background-color: var(--accent);
  color: var(--accent-text);
  font-size: 14px;
  font-weight: 700;
  transition: background-color 0.18s ease, box-shadow 0.18s ease,
    transform 0.18s var(--ease);
}

.header-cta:hover {
  background-color: var(--accent-hover);
  box-shadow: var(--shadow-accent);
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .header-inner {
    height: 60px;
  }

  .header-nav {
    display: none;
  }
}
</style>
