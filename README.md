Playwright BDD Automation Framework

### Technologies Used- 

Playwright
TypeScript
Cucumber BDD
Node.js
Multiple Cucumber HTML Reporter

### Project Structure

bdd-playwright/ 
│ 
├── features/ 
│ ├── login.feature 
│ └── form.feature 
│ 
├── step-definitions/ 
│ 
├── login.steps.ts 
│ ├── form.steps.ts 
│ └── hooks.ts 
│ ├── pages/ 
│ ├── LoginPage.ts
│ └── FormPage.ts 
│ ├── reports/ 
│ ├── generate-report.js 
├── package.json 
└── tsconfig.json


### How to Run the Project -

Install dependencies: npm install

Execute tests: npm test

Generate report: node generate-report.js

Open generated report: reports/html-report/index.html


### Learning Outcomes-

1) Building a BDD automation framework from scratch
2) Writing reusable Playwright automation code
3) Implementing Page Object Model
4) Working with Cucumber DataTables and Scenario Outlines
5) Generating execution reports
6) Analyzing failures and debugging test cases
7) Organizing automation projects using best practices