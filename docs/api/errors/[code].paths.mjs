import { codes } from "./codes.mjs";

// One page per code, so a problem's `type` URL lands on its explanation.
export default {
  paths() {
    return codes.map(({ code, status, title, meaning, fix }) => ({
      params: { code },
      content: [
        `# ${code}`,
        `**${status} · ${title}**`,
        meaning,
        "## What to do",
        fix,
        "See [all error codes](/api/errors/) and [how errors are sent](/api/conventions#errors).",
      ].join("\n\n"),
    }));
  },
};
