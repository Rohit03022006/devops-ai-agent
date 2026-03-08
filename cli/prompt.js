import inquirer from "inquirer";

export async function askUser() {
    const { input } = await inquirer.prompt([
        {
            type: "input",
            name: "input",
            message: "DevOps AI >",
        }
    ]);
    return input;
}