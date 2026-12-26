import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { parse } from "node-html-parser";

const dist = process.argv[2];
let text, blocks;
if (dist) {
  const path = ["/integrations/ses.html", "/integrations/ses/index.html"]
    .map((name) => dist + name)
    .find((name) => existsSync(name));
  assert.ok(path, "Missing SES route");
  const document = parse(readFileSync(path, "utf8"), {
    blockTextElements: { script: true, style: true },
  });
  for (const node of document.querySelectorAll(
    "script,style,nav,head,[hidden],[aria-hidden=true]",
  ))
    node.remove();
  blocks = document.querySelectorAll("pre").map((node) => node.text);
  text = document.text;
} else {
  text = readFileSync(
    new URL("../integrations/ses.mdx", import.meta.url),
    "utf8",
  );
  blocks = Array.from(
    text.matchAll(/```json\s+([^]*?)```/g),
    (match) => match[1],
  );
}
const policies = blocks
  .filter((code) => code.includes('"Statement"'))
  .map((code) => JSON.parse(code));
assert.deepEqual(policies, [
  {
    Version: "2012-10-17",
    Statement: [
      {
        Effect: "Allow",
        Action: [
          "ses:SendEmail",
          "ses:SendRawEmail",
          "ses:SendBulkEmail",
          "ses:SendTemplatedEmail",
          "ses:SendBulkTemplatedEmail",
        ],
        Resource: [
          "arn:aws:ses:us-east-1:123456789012:identity/example.com",
          "arn:aws:ses:us-east-1:123456789012:configuration-set/nitrosend-ses-*",
        ],
      },
    ],
  },
]);
for (const phrase of [
  "sending only",
  "Replace the region, account ID and verified identity",
  "each verified identity",
  "AccessDenied",
  "Reconnecting",
  "new integration ID",
  "production access in each sending region",
  "sandbox",
  "SES and SNS management",
  "AmazonSESFullAccess",
  "AmazonSNSFullAccess",
])
  assert.ok(text.replace(/\s+/g, " ").includes(phrase), phrase);
