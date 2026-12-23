# Analytics configuration

The public deployment is connected to the dedicated Google Analytics 4 stream `G-Q6SKBR5WWY`. Analytics starts off for each browser. Visitors can allow it or withdraw their choice on the English and French analytics settings pages. The portal uses basic consent mode and creates the Google tag script only after a visitor allows analytics. [Google consent mode guide](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic)

## Connect a stream

1. In a Google Analytics account, create a GA4 property and a dedicated **Web** stream for the [live portal](https://llokai.github.io/accessible-public-services-portal/). Copy its **Measurement ID**, which starts with `G-`. It identifies the public destination for the tag. [Google Analytics setup](https://support.google.com/analytics/answer/14183469)
2. Turn off **Enhanced measurement** in the stream. Keep Google signals, advertising integrations and user-provided data collection off for this demo. Review the property's retention and data-redaction settings. [Google tag settings](https://support.google.com/analytics/answer/12131703) · [Google guidance on personal information](https://support.google.com/analytics/answer/6366371)
3. Set `measurementId` in [`docs/assets/analytics-config.js`](docs/assets/analytics-config.js), update the deployment status in this guide and the README, then commit and push `main`. GitHub Pages serves the module as a public file. Use the Measurement ID alone.
4. Open the live site in a fresh browser profile and inspect Network requests. Visit publications and analytics settings with analytics off. There should be no Google tag request. Choose **Allow analytics**, visit a page and activate the PDF link. Check for the corresponding events in GA4 Realtime or with Tag Assistant and DebugView. Return to settings, choose **Turn off analytics**, and reload to verify the tag stays off. [GA4 DebugView](https://support.google.com/analytics/answer/7201382)

## Data and visitor control

| Application event | When queued | Data passed by the application |
| --- | --- | --- |
| `page_view` | Once per document when analytics first becomes allowed | The page origin and path. The code removes query strings and fragments, and provides an empty referrer. |
| `workshop_checklist_download` | When a visitor with analytics allowed activates the tagged link | A fixed event name for link activation. It measures activation independently of download completion. |

The script disables automatic page views in its tag configuration and keeps all three advertising consent fields denied. Google may process cookie identifiers, device and browser data, and its own measurement events when the tag runs. The demo form's selections stay out of the analytics queue and submission requests. [Google tag configuration](https://developers.google.com/analytics/devguides/collection/ga4/reference/config) · [Manual page views](https://developers.google.com/analytics/devguides/collection/ga4/views)

The browser preference is scoped to the portal and configured stream ID. Withdrawal disables the tag immediately, removes the stored consent and clears the portal's GA cookies scoped to the site path. Requests already sent remain subject to the property's settings. The application uses Google's `ga-disable-…` flag for a tag that is already loaded. [Google privacy controls](https://developers.google.com/tag-platform/security/guides/privacy)

## Test without an Analytics account

Run `npm.cmd test -- tests/analytics.spec.js`. The tests intercept external requests and replace Google's loader with a stub. They verify the default off state, opt-in and withdrawal, the English and French controls, and the commands sent to the queue. Confirmation in Google Analytics requires connecting a real stream and repeating the live checks above.
