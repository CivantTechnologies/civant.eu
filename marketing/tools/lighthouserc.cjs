// Run the same budgets and repetitions against the already verified static server.
const { ci } = require("../../lighthouserc.cjs");
const port = process.env.MARKETING_PORT || "3650";
if (!["3650", "3651"].includes(port)) throw new Error("Unexpected test port");
const { url, settings, numberOfRuns } = ci.collect;
module.exports = {
  ci: {
    ...ci,
    collect: {
      numberOfRuns,
      settings,
      url: url.map(value => {
        const path = new URL(value).pathname;
        return `http://127.0.0.1:${port}${path === "/" ? "/" : path + "/"}`;
      }),
    },
  },
};
