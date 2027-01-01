/*
 * LIDAR manuscript landing page: links and feature flags.
 * This is the ONE place to fill in external links before launch.
 *
 * Leave a url as "" to show it as a "coming soon" placeholder.
 * Set a url (full https://...) to turn the placeholder into a live link.
 */
window.LIDAR_SITE = {
  links: {
    // Zenodo record for the manuscript / data deposit
    zenodo:  { label: "Zenodo",        url: "https://zenodo.org/records/25775250" },
    // Nostr post, as shown on Primal (https://primal.net/e/nevent1...)
    nostr:   { label: "Nostr (Primal)", url: "https://primal.net/e/nevent1qqsqvu7krm2sk2dqeazt43fuy563p7dcwn2wpjqtjuwt0sdsh3ltc7ghsuh90" },
    // Bitcoin etch transaction on Mempool (https://mempool.space/tx/<txid>)
    bitcoin: { label: "Bitcoin Etch",  url: "https://mempool.space/tx/755bf7ea1b8aec83acacbba7bd67dcbcc606073926ca62d5a8658c25f6491e51" }
  },

  // DOI shown in the "Cite this" block. Leave "" for the placeholder.
  doi: "10.5281/zenodo.25775250",

  // Preprint / journal citation line (DOI is appended automatically).
  citation: "McKernan K, McKernan C, Kane B, Houde N, Carvalho J, Helbert Y. LIDAR enables multichannel high resolution melting and short amplicon quantification. Zenodo; 2027.",

  // GoatCounter visitor analytics (free, cookie-free). Put the site code here,
  // e.g. "lidar-hrm" for https://lidar-hrm.goatcounter.com. Leave "" to disable.
  // Page views plus clicks on downloads and the viewer are counted.
  goatcounter: "lidar-hrm",

  // Giscus comments (backed by GitHub Discussions).
  // Giscus only works on a PUBLIC repository with Discussions enabled.
  // Keep enabled: false until the repo is public; then fill repoId/categoryId
  // from https://giscus.app and set enabled: true.
  giscus: {
    enabled: false,
    repo: "anandamide420/lidar-multichannel-hrm",
    repoId: "",
    category: "General",
    categoryId: "",
    term: "LIDAR multichannel HRM manuscript: Open Peer Review"
  }
};
