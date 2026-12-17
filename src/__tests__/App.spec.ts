import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import App from "../App.vue";
import { PAGE_COPY } from "../data/site";

describe("App", () => {
  it("renders the shared page copy used by the SEO prerender", () => {
    const wrapper = mount(App);
    const h1 = wrapper.get("h1");
    expect(h1.text()).toBe(PAGE_COPY.heroTitleLines.join(""));
    expect(h1.findAll("br")).toHaveLength(PAGE_COPY.heroTitleLines.length - 1);
    expect(wrapper.get(".hero__lead").text()).toBe(PAGE_COPY.heroLead);
    expect(wrapper.get(".pricing-note").text()).toBe(PAGE_COPY.pricingNote);
    expect(wrapper.get("#faq .section-title").text()).toBe(PAGE_COPY.faqTitle);
  });
});
