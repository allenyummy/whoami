<template>
  <article class="ccard" :class="{ 'is-upcoming': isComingSoon }">
    <div class="ccard__media">
      <img
        :src="previewSrc"
        :alt="app.title"
        width="1280"
        height="800"
      />
    </div>

    <div class="ccard__body">
      <div class="ccard__meta">
        <span class="ccard__idx">{{ app.index }}</span>
        <span class="ccard__cat">{{ app.category }}</span>
        <span
          class="live-badge"
          :class="{ 'live-badge--soon': isComingSoon }"
        >
          <span class="live-dot" aria-hidden="true"></span>
          {{ isComingSoon ? "即將上線" : "已上線" }}
        </span>
      </div>

      <h3 class="ccard__title">
        <a
          v-if="app.url"
          :href="app.url"
          target="_blank"
          rel="noopener noreferrer"
          class="ccard__link"
        >
          {{ app.title }}
        </a>
        <span v-else>{{ app.title }}</span>
      </h3>

      <p class="ccard__summary">{{ app.summary }}</p>

      <ul class="ccard__highlights">
        <li v-for="item in app.highlights" :key="item.lead">
          <strong>{{ item.lead }}</strong>
          <span>{{ item.detail }}</span>
        </li>
      </ul>

      <div class="ccard__footer">
        <ul class="tags">
          <li v-for="tag in app.tags" :key="tag">{{ tag }}</li>
        </ul>

        <span v-if="app.url" class="launch-hint" aria-hidden="true">
          <span>前往體驗</span>
          <AppMark name="arrow-up-right" :size="15" />
        </span>
        <span v-else class="launch-hint launch-hint--soon">
          開發中・敬請期待
        </span>
      </div>
    </div>
  </article>
</template>

<script lang="ts">
import { defineComponent, computed } from "vue";
import type { PropType } from "vue";
import AppMark from "./AppMark.vue";
import type { PortalApp } from "../data/apps";

export default defineComponent({
  name: "AppCard",
  components: { AppMark },
  props: {
    app: {
      type: Object as PropType<PortalApp>,
      required: true,
    },
  },
  setup(props) {
    const previewSrc = computed(
      () => `${import.meta.env.BASE_URL}${props.app.previewImage}`
    );
    const isComingSoon = computed(() => props.app.status === "coming-soon");
    return { previewSrc, isComingSoon };
  },
});
</script>

<style scoped>
.ccard {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition: border-color 0.22s var(--ease), box-shadow 0.22s var(--ease),
    transform 0.22s var(--ease);
}

.ccard:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-4px);
}

.ccard__media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: var(--bg-subtle);
  border-bottom: 1px solid var(--border);
}

.ccard__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.45s var(--ease);
}

.ccard:hover .ccard__media img {
  transform: scale(1.03);
}

.ccard__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 24px 24px;
  gap: 14px;
}

.ccard__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--ink-muted);
}

.ccard__idx {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  color: var(--accent);
}

.ccard__cat {
  font-weight: 600;
  color: var(--ink-secondary);
}

.live-badge {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: var(--radius-full);
  background-color: var(--live-bg);
  color: var(--live-ink);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
}

.live-badge--soon {
  background-color: #fffbeb;
  color: #b45309;
}

.live-badge--soon .live-dot {
  background-color: #f59e0b;
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background-color: var(--live-dot);
}

.ccard__title {
  font-size: 20px;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: var(--ink);
  text-wrap: balance;
}

.ccard__link {
  color: inherit;
  transition: color 0.16s ease;
}

.ccard__link::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}

.ccard:hover .ccard__link {
  color: var(--accent-hover);
}

.ccard__summary {
  font-size: 14.5px;
  line-height: 1.68;
  color: var(--ink-secondary);
}

.ccard__highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  padding: 14px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  margin-top: auto;
}

.ccard__highlights li {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ccard__highlights strong {
  font-size: 15px;
  font-weight: 800;
  color: var(--ink);
  letter-spacing: -0.01em;
}

.ccard__highlights span {
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ink-muted);
}

.ccard__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tags li {
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  padding: 6px 10px;
  border-radius: var(--radius-full);
  background-color: var(--surface-muted);
  color: var(--ink-secondary);
}

.launch-hint {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--accent-hover);
  white-space: nowrap;
}

.launch-hint--soon {
  color: var(--ink-muted);
  font-weight: 600;
}

.ccard.is-upcoming:hover {
  transform: translateY(-2px);
}

.launch-hint :deep(svg) {
  transition: transform 0.2s var(--ease);
}

.ccard:hover .launch-hint--soon {
  color: var(--ink-muted);
  font-weight: 600;
}

.ccard.is-upcoming:hover {
  transform: translateY(-2px);
}

.launch-hint :deep(svg) {
  transform: translate(2px, -2px);
}

@media (max-width: 600px) {
  .ccard__body {
    padding: 18px 18px 20px;
  }

  .ccard__title {
    font-size: 18px;
  }

  .ccard__highlights {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>
