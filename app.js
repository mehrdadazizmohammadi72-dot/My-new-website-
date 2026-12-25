
"use strict";

// NAVA Application Core
const NAVA = {
  version: "0.1.0",
  user: null,

  init() {
    console.log("NAVA is running!");
    this.loadSession();
    this.setupAccessibility();
  },

  loadSession() {
    const savedUser = localStorage.getItem("nava_user");

    if (savedUser) {
      try {
        this.user = JSON.parse(savedUser);
      } catch {
        localStorage.removeItem("nava_user");
      }
    }
  },

  saveUser(user) {
    this.user = user;
    localStorage.setItem("nava_user", JSON.stringify(user));
  },

  logout() {
    this.user = null;
    localStorage.removeItem("nava_user");
  },

  setupAccessibility() {
    document.documentElement.lang = "fa";
    document.documentElement.dir = "rtl";
  },

  createPost(content, type = "text") {
    if (!content.trim()) return null;

    return {
      id: Date.now(),
      content,
      type,
      createdAt: new Date().toISOString()
    };
  }
};

document.addEventListener("DOMContentLoaded", () => {
  NAVA.init();
});
