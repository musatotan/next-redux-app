#!/usr/bin/env node

const inquirer = require("inquirer");
const chalk = require("chalk");
const fs = require("fs-extra");
const path = require("path");
const { execSync } = require("child_process");

async function main() {
  console.log(chalk.blue("🚀 Welcome to Next.js Redux Template Creator!"));
  console.log();

  try {
    // Get project name from command line args or prompt
    let projectName = process.argv[2];

    if (!projectName) {
      const { name } = await inquirer.prompt([
        {
          type: "input",
          name: "name",
          message: "What is your project name?",
          default: "my-redux-app",
          validate: (input) => {
            if (/^[a-z0-9-_]+$/i.test(input)) {
              return true;
            }
            return "Project name can only contain letters, numbers, hyphens, and underscores.";
          },
        },
      ]);
      projectName = name;
    }

    // Get additional project info
    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "description",
        message: "Project description:",
        default: `A Next.js Redux application`,
      },
      {
        type: "input",
        name: "authorName",
        message: "Author name:",
        default: "Your Name",
      },
      {
        type: "input",
        name: "authorEmail",
        message: "Author email:",
        default: "your.email@example.com",
      },
      {
        type: "input",
        name: "githubUsername",
        message: "GitHub username:",
        default: "yourusername",
      },
      {
        type: "confirm",
        name: "installDeps",
        message: "Install dependencies now?",
        default: true,
      },
    ]);

    const projectPath = path.join(process.cwd(), projectName);

    // Check if directory already exists
    if (fs.existsSync(projectPath)) {
      console.log(chalk.red(`❌ Directory ${projectName} already exists!`));
      process.exit(1);
    }

    console.log(chalk.yellow("📥 Downloading template..."));

    // Clone the template repository
    execSync(
      `git clone https://github.com/musatotan/next-redux-template.git "${projectPath}"`,
      {
        stdio: "inherit",
      }
    );

    // Remove .git directory
    fs.removeSync(path.join(projectPath, ".git"));

    console.log(chalk.green("✅ Template downloaded!"));
    console.log(chalk.yellow("🔧 Customizing project..."));

    // Update package.json
    await updatePackageJson(projectPath, projectName, answers);

    // Update README.md
    await updateReadme(projectPath, projectName, answers);

    // Initialize new git repository
    process.chdir(projectPath);
    execSync("git init", { stdio: "inherit" });

    // Install dependencies if requested
    if (answers.installDeps) {
      console.log(chalk.yellow("📦 Installing dependencies..."));
      execSync("npm install", { stdio: "inherit" });
    }

    console.log();
    console.log(chalk.green("🎉 Project created successfully!"));
    console.log();
    console.log(chalk.blue("Next steps:"));
    console.log(`  cd ${projectName}`);
    if (!answers.installDeps) {
      console.log(`  npm install`);
    }
    console.log(`  npm run dev`);
    console.log();
    console.log(chalk.gray("Happy coding! 🚀"));
  } catch (error) {
    console.error(chalk.red("❌ Error creating project:"), error.message);
    process.exit(1);
  }
}

async function updatePackageJson(projectPath, projectName, answers) {
  const packageJsonPath = path.join(projectPath, "package.json");
  const packageJson = await fs.readJson(packageJsonPath);

  // Update package.json with user's information
  packageJson.name = projectName;
  packageJson.description = answers.description;
  packageJson.author = `${answers.authorName} <${answers.authorEmail}>`;
  packageJson.repository = {
    type: "git",
    url: `https://github.com/${answers.githubUsername}/${projectName}.git`,
  };
  packageJson.bugs = {
    url: `https://github.com/${answers.githubUsername}/${projectName}/issues`,
  };
  packageJson.homepage = `https://github.com/${answers.githubUsername}/${projectName}#readme`;

  await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });
}

async function updateReadme(projectPath, projectName, answers) {
  const readmePath = path.join(projectPath, "README.md");
  let readme = await fs.readFile(readmePath, "utf8");

  // Replace template-specific content with user's project info
  readme = readme.replace(/next-redux-template/g, projectName);
  readme = readme.replace(/musatotan/g, answers.githubUsername);
  readme = readme.replace(
    /Musa Totan <your\.email@example\.com>/g,
    `${answers.authorName} <${answers.authorEmail}>`
  );

  // Update the title and description
  readme = readme.replace(
    /# Next\.js Redux Template 🚀\n\nA modern, scalable Next\.js 15 template with Redux Toolkit, TypeScript, and domain-driven architecture\./,
    `# ${projectName} 🚀\n\n${answers.description}`
  );

  await fs.writeFile(readmePath, readme);
}

main().catch(console.error);
