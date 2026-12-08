// outsource dependencies
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup, configure } from "@testing-library/react";

// jsdom does not implement window.scrollTo; TanStack Router calls it to restore scroll position
window.scrollTo = () => {};

// testing-library renders into document.body; cleanup removes those DOM nodes after each test
afterEach(() => {
    cleanup();
});

// extend default polling timeout for waitFor / findBy queries from 1 s to 3 s
configure({ asyncUtilTimeout: 3000 });
