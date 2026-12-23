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

Run `npm.cmd test -- tests/analytics.spec.js`. The tests intercept external requests and replace Google's loader with a stub. They verify the default off state, opt-in and withdrawal, the English and French controls, and the commands sent to the queue. These tests do not confirm receipt in Google Analytics.

## Live verification

On December 23, 2026, all 18 consent tests passed across Chromium, Firefox and WebKit at desktop and narrow widths. A separate isolated Chromium session tested the deployed site with the real Google tag and stream:

- Before opt-in, the browser recorded zero Google requests.
- After opt-in, the Google tag loaded with HTTP 200. Three `page_view` events and one `workshop_checklist_download` event received HTTP 204 responses from Google's collection endpoint. The observed event locations excluded query strings and fragments, and the referrer was empty.
- Withdrawal removed both portal analytics cookies and enabled the tag's disable flag. Revisiting publications and activating the PDF link produced zero additional Google requests during the observation period.
- An installed Chrome visit also confirmed the visible off → allowed → off states, persistence while navigating to publications and back, and activation of the PDF link.

GA4 Realtime initially showed no data. After the installed Chrome visit, the matching property's Realtime overview displayed one active user, three `page_view` events and one `workshop_checklist_download` event. It also showed Google's `first_visit`, `session_start` and `user_engagement` events. These are the report's observed counts for that period, rather than an exact reconciliation of the isolated test session. This confirms receipt in Realtime; standard reports and long-term reporting were not checked. Other reports may take 24–48 hours to populate. [Google collection verification](https://support.google.com/analytics/answer/10201247) · [Detailed results and limitations](TESTING_REPORT.md#live-ga4-connection)

The account-side Enhanced measurement, advertising, retention and redaction settings described above have not been independently audited. Keep them within the intended scope before using the data for analysis. The test visits contribute measurement data to the property.
