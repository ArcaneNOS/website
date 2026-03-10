import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

const ASSETS_DIR = join(import.meta.dirname, "..", "public", "assets");

const assets = {
  // Backgrounds
  "header.png": "https://www.figma.com/api/mcp/asset/2688371c-fb26-4562-8b52-fc997aa03af6",
  "bg-blue.png": "https://www.figma.com/api/mcp/asset/e9a6eb0b-a232-4ced-9e8d-c353bd6db0b1",
  "server-statut-main.png": "https://www.figma.com/api/mcp/asset/df2c71f8-c230-4203-a55f-89fc5de571a9",
  "ranking-board.png": "https://www.figma.com/api/mcp/asset/0fabf12a-9836-426e-b1a8-524d95257676",
  "footer-section.png": "https://www.figma.com/api/mcp/asset/50990fb4-aaf6-45f2-bafc-6004c3043470",

  // Logos
  "main-logo.png": "https://www.figma.com/api/mcp/asset/d8d16fc2-5b1a-47cf-a6a5-5f2f0708d513",
  "logo.png": "https://www.figma.com/api/mcp/asset/9fefdcbf-8fc5-4fbe-a47c-d4376f3ab151",

  // Buttons
  "button.png": "https://www.figma.com/api/mcp/asset/0396309d-3638-416b-942a-de193df5d3d2",
  "news-button.png": "https://www.figma.com/api/mcp/asset/96690e8f-d508-4683-87a0-b4a70345a900",

  // Navbar icons
  "facebook-logo.png": "https://www.figma.com/api/mcp/asset/240e52f6-6cfb-437a-81ae-94d740b7f05f",
  "twitch-logo.png": "https://www.figma.com/api/mcp/asset/014c2a72-1524-4959-8025-ee6b00035b7d",
  "discord-logo.png": "https://www.figma.com/api/mcp/asset/8debed00-5193-42fd-8018-b449396fd0fa",
  "white-line.png": "https://www.figma.com/api/mcp/asset/17486c28-4c04-4062-8d70-b3f152995f26",
  "web-icon.png": "https://www.figma.com/api/mcp/asset/2f7e70f7-aa13-4a34-a05c-affc24eab2a6",
  "vector.png": "https://www.figma.com/api/mcp/asset/a51ffddc-7f21-4de6-96a0-03ad891701e0",
  "ellipse3.png": "https://www.figma.com/api/mcp/asset/3c05a38a-fa3c-43f9-b99f-4fd950b394fa",
  "vector1.png": "https://www.figma.com/api/mcp/asset/a570e197-339a-4b71-ba2a-8b46e6643a56",
  "frame.png": "https://www.figma.com/api/mcp/asset/75943e1e-15a9-4e9e-96f7-033afa396eb2",

  // Section title decorations
  "icon-left.png": "https://www.figma.com/api/mcp/asset/04cb459a-c2cd-4ec3-a108-81ff8106a68e",
  "icon-right.png": "https://www.figma.com/api/mcp/asset/afe587b6-1c35-4193-a14b-b69c28245c72",
  "icon-dark.png": "https://www.figma.com/api/mcp/asset/5c2626be-e747-4142-aef3-8c6bd268c80f",
  "icon-dark-right.png": "https://www.figma.com/api/mcp/asset/fb793cad-a0ce-469a-9b06-652f7e1bd8d8",

  // Server section
  "clock-icon.png": "https://www.figma.com/api/mcp/asset/d1ddf539-559d-449e-85cc-db2e21340c7a",
  "check-icon.png": "https://www.figma.com/api/mcp/asset/21081849-c2d6-45b6-890b-ced9a6c594e3",
  "check-icon1.png": "https://www.figma.com/api/mcp/asset/215aa6c6-bc72-4735-a64f-7e5eb2ad0472",
  "error-icon.png": "https://www.figma.com/api/mcp/asset/1c5eb388-5d3f-43ca-ae5f-af1981ec6949",

  // News section
  "icon4.png": "https://www.figma.com/api/mcp/asset/e4dde34a-ce05-4b6d-ad71-bd0b9a1b9771",
  "separator.png": "https://www.figma.com/api/mcp/asset/dea19d22-94a1-4541-ae51-daf36435f403",
  "layer1.png": "https://www.figma.com/api/mcp/asset/8eca839a-b01e-4de0-b838-1569f99f4c71",
  "news-image1.png": "https://www.figma.com/api/mcp/asset/b0596c00-23b5-43ba-b8ff-d12fb59b69c8",
  "news-image2.png": "https://www.figma.com/api/mcp/asset/92d4bd9b-3e33-4428-903e-6f07ab7614b0",

  // Footer partner icons
  "discord-footer.png": "https://www.figma.com/api/mcp/asset/597923dd-bd7d-415e-8ac8-8d7d67ce4b72",
  "elitepvpers.png": "https://www.figma.com/api/mcp/asset/146cba6c-f369-42fa-811e-dc49796de8e6",
  "elitepvpers2.png": "https://www.figma.com/api/mcp/asset/7a2d40ed-e4ad-4349-864e-c52542a9b74c",
  "cheat-gam3.png": "https://www.figma.com/api/mcp/asset/17517bd0-4238-432f-a55d-ae491574f82e",
  "ragezone.png": "https://www.figma.com/api/mcp/asset/b55038b2-a15b-42bd-b675-41f5ece47fb1",
};

await mkdir(ASSETS_DIR, { recursive: true });

let success = 0;
let fail = 0;

for (const [filename, url] of Object.entries(assets)) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(join(ASSETS_DIR, filename), buffer);
    console.log(`OK: ${filename} (${buffer.length} bytes)`);
    success++;
  } catch (e) {
    console.error(`FAIL: ${filename} - ${e.message}`);
    fail++;
  }
}

console.log(`\nDone: ${success} OK, ${fail} FAIL`);
