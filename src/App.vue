<template>
  <div id="top" class="portal-page">
    <SiteHeader :profile="profile" />

    <main>
      <section class="hero">
        <div class="wrap hero__inner">
          <div class="hero__text">
            <h1 class="hero__title">
              用 AI 把你的想法<br />變成真正上線的產品
            </h1>
            <p class="hero__lead">
              我不靠空泛的簡報提案，直接用已經上線運作的作品說話。以訂閱制方式把我的
              AI
              設計與開發工作流產品化——你專注在點子與商業方向，我負責把功能穩定交付到真實使用者手上。
            </p>

            <div class="hero__actions">
              <a href="#cases" class="btn btn--primary">
                <span>瀏覽實作案例</span>
                <AppMark name="arrow-right" :size="16" />
              </a>
              <a href="#workflow" class="btn btn--ghost">了解訂閱合作</a>
            </div>
          </div>

          <div class="hero__visual">
            <div class="pv">
              <span class="pv__glow" aria-hidden="true"></span>
              <div class="pv__head">
                <span class="pv__title">公開上線作品目錄</span>
                <span class="pv__count">{{ apps.length }} 個已部署</span>
              </div>
              <ol class="pv__list">
                <li v-for="app in apps" :key="app.id">
                  <a
                    :href="app.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pv__row"
                  >
                    <span class="pv__no">{{ app.index }}</span>
                    <span class="pv__info">
                      <strong>{{ app.name }}</strong>
                      <small>{{ app.category }}</small>
                    </span>
                    <span class="pv__go" aria-hidden="true">
                      <AppMark name="arrow-up-right" :size="15" />
                    </span>
                  </a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="cases" class="cases-section" aria-label="實作案例">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title">實作案例</h2>
            <p class="section-desc">
              每個作品都從真實生活或工作痛點出發，完整設計並公開部署，點擊卡片即可直接開啟體驗。
            </p>
          </div>

          <div class="filters">
            <div class="filters__group" role="group" aria-label="依類別篩選">
              <button
                type="button"
                class="chip"
                :class="{ 'is-active': selectedCategory === 'all' }"
                :aria-pressed="selectedCategory === 'all'"
                @click="selectedCategory = 'all'"
              >
                全部作品
              </button>
              <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                class="chip"
                :class="{ 'is-active': selectedCategory === cat.id }"
                :aria-pressed="selectedCategory === cat.id"
                @click="selectedCategory = cat.id"
              >
                {{ cat.label }}
              </button>
            </div>

            <p class="filters__count" aria-live="polite">
              <span>{{ filteredApps.length }}</span> 個線上作品
            </p>
          </div>

          <div class="case-grid">
            <AppCard v-for="app in filteredApps" :key="app.id" :app="app" />
          </div>
        </div>
      </section>

      <section id="workflow" class="workflow-section" aria-label="訂閱合作流程">
        <div class="wrap">
          <div class="section-head">
            <h2 class="section-title">訂閱制 AI 開發，怎麼合作？</h2>
            <p class="section-desc">
              適合想快速驗證點子、打造專屬工具或持續迭代產品，卻不想自建龐大開發團隊的創辦人與個人經營者。
            </p>
          </div>

          <ol class="workflow-grid">
            <li
              v-for="item in workflowSteps"
              :key="item.step"
              class="workflow-item"
            >
              <span class="workflow-step">{{ item.step }}</span>
              <h3 class="workflow-title">{{ item.title }}</h3>
              <p class="workflow-desc">{{ item.description }}</p>
            </li>
          </ol>
        </div>
      </section>

      <ProfileHeader :profile="profile" :links="socialLinks" />
    </main>

    <footer class="portal-footer">
      <div class="wrap footer-inner">
        <p>
          Copyright © {{ currentYear }} {{ profile.fullName }}. All rights
          reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from "vue";
import SiteHeader from "./components/SiteHeader.vue";
import ProfileHeader from "./components/ProfileHeader.vue";
import AppCard from "./components/AppCard.vue";
import AppMark from "./components/AppMark.vue";
import {
  APP_CATEGORIES,
  PORTAL_APPS,
  PROFILE,
  SOCIAL_LINKS,
  WORKFLOW_STEPS,
} from "./data/apps";
import type { AppCategoryId } from "./data/apps";

export default defineComponent({
  name: "App",
  components: {
    SiteHeader,
    ProfileHeader,
    AppCard,
    AppMark,
  },
  setup() {
    const currentYear = new Date().getFullYear();
    const selectedCategory = ref<"all" | AppCategoryId>("all");

    const filteredApps = computed(() => {
      if (selectedCategory.value === "all") {
        return PORTAL_APPS;
      }
      return PORTAL_APPS.filter(
        (app) => app.categoryId === selectedCategory.value
      );
    });

    return {
      apps: PORTAL_APPS,
      categories: APP_CATEGORIES,
      workflowSteps: WORKFLOW_STEPS,
      profile: PROFILE,
      socialLinks: SOCIAL_LINKS,
      selectedCategory,
      filteredApps,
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
}

.wrap {
  width: 100%;
  max-width: calc(var(--maxw) + var(--gutter) * 2);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

/* Hero */
.hero {
  position: relative;
  padding: clamp(52px, 7vw, 96px) 0 clamp(44px, 6vw, 76px);
  background: linear-gradient(180deg, #f6faff 0%, #ffffff 100%);
  border-bottom: 1px solid var(--border);
}

.hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 64px);
  align-items: center;
}

.hero__title {
  font-size: clamp(32px, 4.4vw, 50px);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.03em;
  color: var(--ink);
  text-wrap: balance;
}

.hero__lead {
  margin-top: 20px;
  font-size: clamp(15.5px, 1.4vw, 17px);
  line-height: 1.75;
  color: var(--ink-secondary);
  max-width: 54ch;
}

.hero__actions {
  margin-top: 30px;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 24px;
  border-radius: var(--radius-full);
  font-size: 15px;
  font-weight: 700;
  border: 1.5px solid transparent;
  transition: background-color 0.18s ease, border-color 0.18s ease,
    color 0.18s ease, box-shadow 0.18s ease, transform 0.18s var(--ease);
  white-space: nowrap;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn--primary {
  background-color: var(--accent);
  color: var(--accent-text);
}

.btn--primary:hover {
  background-color: var(--accent-hover);
  box-shadow: var(--shadow-accent);
}

.btn--ghost {
  background-color: var(--surface);
  border-color: var(--border-hover);
  color: var(--ink);
}

.btn--ghost:hover {
  border-color: var(--ink);
}

/* Hero Visual Panel (anbon-inspired directory panel) */
.hero__visual {
  position: relative;
}

.pv {
  position: relative;
  border-radius: var(--radius-lg);
  background-color: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card-hover);
  padding: 22px 24px;
  overflow: hidden;
}

.pv__glow {
  position: absolute;
  top: -64px;
  right: -64px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(34, 195, 230, 0.22) 0%,
    rgba(26, 143, 227, 0.08) 45%,
    transparent 72%
  );
  pointer-events: none;
}

.pv__head {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--border);
}

.pv__title {
  font-size: 14px;
  font-weight: 700;
  color: var(--ink);
}

.pv__count {
  font-size: 12.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--accent-hover);
  background-color: var(--accent-tint);
  padding: 4px 10px;
  border-radius: var(--radius-full);
}

.pv__list {
  position: relative;
  display: flex;
  flex-direction: column;
}

.pv__list li + li {
  border-top: 1px solid var(--border);
}

.pv__row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 6px;
  border-radius: var(--radius-sm);
  transition: background-color 0.16s ease, padding-left 0.18s var(--ease);
}

.pv__row:hover {
  background-color: var(--bg-subtle);
  padding-left: 10px;
}

.pv__no {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--accent);
  width: 22px;
}

.pv__info {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.pv__info strong {
  font-size: 15px;
  font-weight: 700;
  color: var(--ink);
}

.pv__info small {
  font-size: 12.5px;
  color: var(--ink-muted);
}

.pv__go {
  color: var(--ink-muted);
  transition: color 0.16s ease, transform 0.18s var(--ease);
}

.pv__row:hover .pv__go {
  color: var(--accent-hover);
  transform: translate(2px, -2px);
}

/* Cases Section */
.cases-section {
  padding: clamp(56px, 7vw, 96px) 0;
}

.section-head {
  max-width: 680px;
  margin-bottom: 28px;
}

.section-title {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.025em;
  color: var(--ink);
}

.section-desc {
  margin-top: 10px;
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--ink-secondary);
}

.filters {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.filters__group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.chip {
  min-height: 38px;
  padding: 0 16px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background-color: var(--surface);
  color: var(--ink-secondary);
  font-size: 14px;
  font-weight: 600;
  transition: background-color 0.16s ease, border-color 0.16s ease,
    color 0.16s ease;
}

.chip:hover {
  border-color: var(--border-hover);
  color: var(--ink);
}

.chip.is-active {
  background-color: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}

.filters__count {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-muted);
  font-variant-numeric: tabular-nums;
}

.filters__count span {
  color: var(--ink);
  font-weight: 800;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}

/* Workflow Section */
.workflow-section {
  padding: clamp(56px, 7vw, 92px) 0;
  background-color: var(--bg-subtle);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.workflow-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin-top: 36px;
}

.workflow-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 20px;
  border-top: 2px solid var(--border-hover);
}

.workflow-step {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
}

.workflow-title {
  font-size: 18px;
  font-weight: 800;
  line-height: 1.35;
  color: var(--ink);
}

.workflow-desc {
  font-size: 14.5px;
  line-height: 1.72;
  color: var(--ink-secondary);
}

/* Footer */
.portal-footer {
  padding: 24px 0 36px;
  font-size: 13px;
  color: var(--ink-muted);
}

.footer-inner {
  padding-top: 24px;
  border-top: 1px solid var(--border);
  text-align: center;
}

@media (max-width: 900px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
  }

  .workflow-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}

@media (max-width: 780px) {
  .case-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
}

@media (max-width: 600px) {
  .hero__actions .btn {
    width: 100%;
  }

  .pv {
    padding: 18px;
  }
}
</style>
