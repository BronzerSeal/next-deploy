// import {test, expect} from "@playwright/test"

// test.describe('Check link redirection', () => {
//     const links = [
//         {name:"Community", urlPattern: /community/},
//         {name:"Docs", urlPattern: /docs/},
//         {name:"API", urlPattern: /api/}
//     ]

//     for (const {name, urlPattern} of links) {
//         test(`should redirect to ${name}`, async({page}) => {
//             await page.goto('url')

//         await page.getbyRole("link", {name}).click()

//         await expect(page).toHaveUrl(urlPattern)
//         });
//     }
// });
