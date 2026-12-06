<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="app-mark"
    aria-hidden="true"
  >
    <!-- lets-xiangqi: minimalist Xiangqi board & central piece -->
    <g v-if="name === 'xiangqi'">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2.5"
        stroke="currentColor"
        stroke-width="1.75"
      />
      <path
        d="M3 9h18M3 15h18M9 3v18M15 3v18"
        stroke="currentColor"
        stroke-width="1.2"
        stroke-opacity="0.35"
      />
      <circle
        cx="12"
        cy="12"
        r="4.25"
        fill="#ffffff"
        stroke="currentColor"
        stroke-width="1.75"
      />
      <path
        d="M12 10v4M10 12h4"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
      />
    </g>

    <!-- lets-stock: minimalist candlestick chart -->
    <g v-else-if="name === 'stock'">
      <path
        d="M4 19h16"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
      />
      <path
        d="M7.5 10v6M7.5 8v2"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <rect
        x="5.75"
        y="10.5"
        width="3.5"
        height="4.5"
        rx="0.75"
        fill="currentColor"
      />
      <path
        d="M12.5 6.5v10"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <rect
        x="10.75"
        y="8.5"
        width="3.5"
        height="5.5"
        rx="0.75"
        fill="#ffffff"
        stroke="currentColor"
        stroke-width="1.6"
      />
      <path
        d="M17.5 4.5v11"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <rect
        x="15.75"
        y="6.25"
        width="3.5"
        height="6"
        rx="0.75"
        fill="currentColor"
      />
    </g>

    <!-- lets-zone: minimalist territory capture / map zone -->
    <g v-else-if="name === 'zone'">
      <path
        d="M12 21s6.5-5.2 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.8 12 21 12 21Z"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linejoin="round"
      />
      <circle
        cx="12"
        cy="10.5"
        r="2.4"
        stroke="currentColor"
        stroke-width="1.75"
      />
    </g>

    <!-- startup-notes: minimalist open notebook / document -->
    <g v-else-if="name === 'notes'">
      <path
        d="M5 4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-15Z"
        stroke="currentColor"
        stroke-width="1.75"
      />
      <path
        d="M8.5 8h7M8.5 12h7M8.5 16h4.5"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
      />
    </g>

    <!-- default app mark -->
    <g v-else-if="name === 'default'">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="3"
        stroke="currentColor"
        stroke-width="1.75"
      />
      <path
        d="M8 9h8M8 13h5"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
      />
    </g>

    <!-- Social: GitHub -->
    <path
      v-else-if="name === 'github'"
      fill="currentColor"
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.862 8.162 6.838 9.488.5.087.687-.213.687-.475 0-.238-.012-1.025-.012-1.863-2.513.463-3.163-.612-3.363-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.513 2.337 1.088 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.113 2.5.338 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.338 4.688-4.563 4.938.363.312.675.912.675 1.85 0 1.337-.012 2.412-.012 2.75 0 .262.187.575.687.475A10.013 10.013 0 0 0 22 12c0-5.525-4.475-10-10-10Z"
    />

    <!-- Social: LinkedIn -->
    <path
      v-else-if="name === 'linkedin'"
      fill="currentColor"
      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z"
    />

    <!-- Social: Medium -->
    <path
      v-else-if="name === 'medium'"
      fill="currentColor"
      d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z"
    />

    <!-- UI: Arrow Up Right -->
    <path
      v-else-if="name === 'arrow-up-right'"
      d="M7 17 17 7M9 7h8v8"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- UI: Arrow Right -->
    <path
      v-else-if="name === 'arrow-right'"
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- UI: Check -->
    <path
      v-else-if="name === 'check'"
      d="m5 12.5 4.2 4.2L19 7"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- Social: Gmail / Mail -->
    <g v-else-if="name === 'gmail'">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        stroke-width="1.8"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";

export type MarkName =
  | "xiangqi"
  | "stock"
  | "zone"
  | "notes"
  | "default"
  | "github"
  | "linkedin"
  | "medium"
  | "gmail"
  | "arrow-up-right"
  | "arrow-right"
  | "check";

export default defineComponent({
  name: "AppMark",
  props: {
    name: {
      type: String as PropType<MarkName>,
      required: true,
    },
    size: {
      type: [Number, String],
      default: 24,
    },
  },
});
</script>

<style scoped>
.app-mark {
  display: inline-block;
  flex-shrink: 0;
}
</style>
