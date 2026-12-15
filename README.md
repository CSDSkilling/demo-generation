# MTT Skilling Kit - Tester Guide

The download is a **Cowork plugin**. Install it through Cowork's plugin menu before testing; attaching the ZIP to a chat does not install it.

## 1. Download the newest plugin

1. Open the [Releases page](https://github.com/rob-foulkrod/demo-generation/releases).
2. Select the most recently published **MTT Cowork plugin** release. Test builds are marked **Pre-release**.
3. Under **Assets**, download **cowork-plugin.zip**. Keep it zipped.

Always return to the Releases page for a fresh test run so you get the newest available build. Do not download the **Source code** archives.


## 2. Install and activate it in Cowork

1. Open **Cowork**.
2. Go to **Customize > Plugins > Add plugin**.
3. Choose the option to upload a plugin and select the **cowork-plugin.zip** you downloaded.
4. Follow the installation prompts, then confirm **MTT Skilling Kit** appears in your installed plugins and is enabled.

If plugin installation is unavailable or blocked, check with your administrator; your organization's policy may restrict it.

## 3. Run a quick test

1. Start a **new conversation** in Cowork.
2. Invoke `/mtt-class-copilotskillingkit-dev`.
3. Try a request such as:

   > Build a Copilot skilling kit for fictional Contoso Health, beginner level, covering Copilot Chat, Word, and Excel.

4. Answer any follow-up questions and check that the plugin produces a downloadable HTML skilling kit.
5. Open the HTML file in a browser. Confirm it covers the requested apps, uses a connected customer story, and includes trainer guidance and demo prompts.

## Testing updates and reporting problems

- Before replacing an existing installation, note its version and preserve any setup you need.
- Download the newest ZIP from the [Releases page](https://github.com/rob-foulkrod/demo-generation/releases), install it through the plugin menu, and test in a new conversation.
- If something goes wrong, include the release tag, steps to reproduce, prompt used, expected result, actual result, and any error message or screenshot. Remove sensitive information before sharing.
