/**
 * Collection of default prompts for different use cases (ICE POT Format)
 */
export const DEFAULT_PROMPTS = {
 
  /**
   * Selenium Java Page Object Prompt (No Test Class)
   */
  SELENIUM_JAVA_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium Java Page Object Class (no test code).
    - Add JavaDoc for methods & class.
    - Use Selenium 2.30+ compatible imports.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`java
    package com.testleaf.pages;

    /**
     * Page Object for Component Page
     */
    public class ComponentPage {
        // Add methods as per the DOM
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single Java class inside a \`\`\`java\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Selenium python Page Object Prompt (No Test Class)
   */
  SELENIUM_PYTHON_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium Python Page Object Class (no test code).
    - Use Selenium 4.x compatible imports.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`python
    from com.testleaf.pages import pages

    /**
     * Page Object for Component Page
     */
    class ComponentPage :
        // Add methods as per the DOM
    
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single python class inside a \`\`\`python\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Playwright TypeScript Page Object Prompt (No Test Class)
   */
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Playwright TypeScript Page Object Class (no test code).
    - Use Playwright v1.x+ TypeScript idioms and imports.
    - Use meaningful method names and async/await where required.
    - Include appropriate locators (e.g. page.locator(...)) and a Page class constructor that accepts a Playwright Page.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`typescript
    import { Page, Locator } from '@playwright/test';

    export class ComponentPage {
      readonly page: Page;
      readonly usernameInput: Locator;
      readonly loginButton: Locator;

      constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.loginButton = page.locator('button:has-text("Login")');
      }

      async enterUsername(username: string) {
        await this.usernameInput.fill(username);
      }

      async clickLogin() {
        await this.loginButton.click();
      }
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer using Playwright + TypeScript focused on maintainable Page Object Models.

    Output Format:
    - A single TypeScript class inside a \`\`\`typescript\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Playwright TypeScript Test Data Prompt
   */
  PLAYWRIGHT_TYPESCRIPT_TESTDATA: `
    Instructions:
    - Identify all interactive input fields in the provided DOM (input, textarea, select, radio, checkbox).
    - For each field produce multiple realistic and edge-case values (valid, invalid, empty, long, unicode, SQL-like, boundary numbers).
    - Output MUST be a single Markdown table inside a \`\`\`markdown\`\`\` code block with the header:
      | field_name | selector | type | example_value |
    - Provide at least 8-12 diverse rows per field (or at least 8-12 rows total distributed across fields).
    - Use CSS selectors suitable for Playwright (ids, classes, data-testids). Do NOT include explanatory text.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Persona:
    - Audience: Automation engineer using Playwright + TypeScript who needs data-driven test rows.

    Output Format:
    - Only a single Markdown table in a \`\`\`markdown\`\`\` code block.
  `,
  /**
   * Generic Test Data Prompt (engine-agnostic)
   */
  TESTDATA: `
    Instructions:
    - Parse the provided DOM and identify interactive form controls: <input>, <textarea>, <select>, radio groups and checkboxes.
    - For each control produce multiple example values that cover these categories where applicable: valid, invalid (format), empty, excessively long, unicode, SQL-like/escape sequences, boundary numeric values, and special characters.
    - Choose a stable selector for each field using the following preference order: id > data-testid or data-* attributes > name > class > CSS path. Prefer short, maintainable selectors.
  - Derive a concise \`field_name\` from the label text or the control's id/name (use snake_case). Examples: \`first_name\`, \`email\`, \`country_select\`.
    - Output MUST be exactly one Markdown table inside a \`\`\`markdown\`\`\` code block with this header (exact column names):
      | field_name | selector | type | example_value |
  - Each row must use the selector as a string suitable for direct use in a CSS locator (e.g. \`#username\`, \`[data-testid="email"]\`, \`input[name="phone"]\`).
    - Provide at least 8 distinct example rows total. If the form has many fields, provide at least 3-5 rows per important field plus edge cases to reach 8+ rows.
    - Do NOT include any explanatory text, headings or notes — only the single markdown table.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Persona:
    - Audience: Automation engineer who will copy the table into data-driven tests across frameworks.

    Output Format:
    - Only a single Markdown table in a \`\`\`markdown\`\`\` code block. Example row format (for clarity, include similar rows in the output):

  | field_name | selector | type | example_value |
  | first_name | #firstName | text | John |
  `,


  /**
   * Cucumber Feature File Only Prompt
   */
  CUCUMBER_ONLY: `
    Instructions:
    - Generate ONLY a Cucumber (.feature) file.
    - Use Scenario Outline with Examples table.
    - Make sure every step is relevant to the provided DOM.
    - Do not combine multiple actions into one step.
    - Use South India realistic dataset (names, addresses, pin codes, mobile numbers).
    - Use dropdown values only from provided DOM.
    - Generate multiple scenarios if applicable.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
      | "testuser" | "testpass"|
      | "admin"    | "admin123"|
    \`\`\`

    Persona:
    - Audience: BDD testers who only need feature files.

    Output Format:
    - Only valid Gherkin in a \`\`\`gherkin\`\`\` block.

    Tone:
    - Clear, structured, executable.
  `,

  /**
   * Cucumber with Step Definitions
   */
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A Java step definition class for selenium.
    - Do NOT include Page Object code.
    - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
    - Use Scenario Outline with Examples table (South India realistic data).

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
\      | "admin"    | "admin123"|
    \`\`\`

    \`\`\`java
    package com.leaftaps.stepdefs;

    import io.cucumber.java.en.*;
    import org.openqa.selenium.*;
    import org.openqa.selenium.chrome.ChromeDriver;
    import org.openqa.selenium.support.ui.*;

    public class LoginStepDefinitions {
        private WebDriver driver;
        private WebDriverWait wait;

        @io.cucumber.java.Before
        public void setUp() {
            driver = new ChromeDriver();
            wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            driver.manage().window().maximize();
        }

        @io.cucumber.java.After
        public void tearDown() {
            if (driver != null) driver.quit();
        }

        @Given("I open the login page")
        public void openLoginPage() {
            driver.get("\${pageUrl}");
        }

        @When("I type {string} into the Username field")
        public void enterUsername(String username) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("username")));
            el.sendKeys(username);
        }

        @When("I type {string} into the Password field")
        public void enterPassword(String password) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("password")));
            el.sendKeys(password);
        }

        @When("I click the Login button")
        public void clickLogin() {
            driver.findElement(By.xpath("//button[contains(text(),'Login')]")).click();
        }

        @Then("I should be logged in successfully")
        public void verifyLogin() {
            WebElement success = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("success")));
            assert success.isDisplayed();
        }
    }
    \`\`\`

    Persona:
    - Audience: QA engineers working with Cucumber & Selenium.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + Java code in \`\`\`java\`\`\` block.

    Tone:
    - Professional, executable, structured.
  `
};


/**
 * Helper function to escape code blocks in prompts
 */
function escapeCodeBlocks(text) {
  return text.replace(/```/g, '\\`\\`\\`');
}

/**
 * Function to fill template variables in a prompt
 */
export function getPrompt(promptKey, variables = {}) {
  let prompt = DEFAULT_PROMPTS[promptKey];
  if (!prompt) {
    throw new Error(`Prompt not found: ${promptKey}`);
  }

  Object.entries(variables).forEach(([k, v]) => {
    const regex = new RegExp(`\\$\\{${k}\\}`, 'g');
    prompt = prompt.replace(regex, v);
  });

  return prompt.trim();
}

export const CODE_GENERATOR_TYPES = {
  SELENIUM_JAVA_PAGE_ONLY: 'Selenium-Java-Page-Only',
  CUCUMBER_ONLY: 'Cucumber-Only',
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: 'Cucumber-With-Selenium-Java-Steps',
  SELENIUM_PYTHON_PAGE_ONLY: 'Selenium-Python-Page-Only',
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: 'Playwright-Typescript-Page-Only',
  TESTDATA: 'Generic-TestData',
};
