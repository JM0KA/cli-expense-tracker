import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

class Expense {
    constructor(description, category, amount) {
        this.description = description;
        this.category = category;
        this.amount = amount;

    }
}

let Expense_List = [];
const rl = readline.createInterface({ input, output });

async function addExpense() {
    let newDescription = (await rl.question("\nwhat is this expense?\t")).toLowerCase();
    let newCategory = (await rl.question("\nwhat category does this fall under?\t")).toLowerCase();
    let newAmount = Number(await rl.question("\nHow much does this cost?\t"));

    Expense_List.push(new Expense(newDescription, newCategory, newAmount))

    return;
};

function getTotal() {

    let total = 0;

    Expense_List.forEach((expense) => {
        total += expense.amount;
    });

    console.log("\nTotal: $", total);
    console.log();

};

async function getTotalByCategory() {
    let categoryReq = await rl.question('\nWhat cateogry would you like to search for?\t')
    let total = 0;
    let matches = 0;

    console.log();

    Expense_List.forEach((expense) => {
        if (categoryReq === expense.category) {
            total += expense.amount
            matches += 1;
        }

        if (matches = 0) {
            console.log('Sorry, we could not find anything with that category type.')
        }
    })

    console.log(`The total amount for ${categoryReq} is: $`, total)
    console.log();
};

function listExpenses() {
    let expenseCount = 0;
    console.log();

    if (Expense_List.length === 0) {
        console.log('\nThere are no expenses as of right now\n')
    } else {
        Expense_List.forEach((expense) => {

            let expenseValues = Object.values(expense).join(", ");
            expenseCount += 1;

            console.log(`${expenseCount}: ${expenseValues}`)
        })
        console.log();
    }
}

async function deleteExpense() {

    console.log('\nHere is your expense list:\n');

    listExpenses();

    let userChoice = Number(await rl.question('\nPlease enter the number of the expense you would like to delete.\t')) - 1;

    console.log();

    if (!isNaN(userChoice) && userChoice >= 0 && userChoice < Expense_List.length) {
        Expense_List.splice(userChoice, 1)
        console.log('Here is your updated Expense List:')
    } else {
        console.log('invalid index');
    }

    listExpenses();
}

async function promptUser(string) {
    let answer = await rl.question(`${string}`);

    return answer;
}

async function runTracker() {
    let done = false;

    console.log('\nWelcome to the expense tracker!')

    while (!done) {
        const options = ['Show Expenses', 'Add Expense', 'Get Expense Total', 'Get Total by Category', 'Delete Expense', 'Exit']
        console.log('Please select an option:\n')

        options.forEach((option, index) => {
            console.log(`${index}: ${option}`)
        })

        console.log();

        let choice = Number(await promptUser('Please enter the number of the option you would like: \t'));

        if (!isNaN(choice) && choice >= 0 && choice < options.length) {
            switch (choice) {
                case 0:
                    listExpenses();
                    break;

                case 1:
                    let addAnother;

                    do {
                        await addExpense();

                        addAnother = (await promptUser('\nWould you like to add another expense? (y/n)\t'));

                    } while (addAnother.toLowerCase() === 'y');

                    console.log();
                    break;

                case 2:
                    getTotal();

                    console.log();
                    break;
                case 3:
                    let searchAgain;

                    do {
                        await getTotalByCategory();
                        searchAgain = (await promptUser('Would you like to search another category? (y/n)\t'));
                    } while (searchAgain.toLowerCase() === 'y');


                    console.log();
                    break;

                case 4:
                    let deleteAnother;
                    do {
                        if (Expense_List.length === 0) {
                            console.log('There are no more expenses to delete at this time');
                            break;
                        }
                        await deleteExpense();
                        if (Expense_List.length === 0) {
                            console.log('There are no more expenses to delete at this time');
                            break;
                        }
                        deleteAnother = (await promptUser('Would you like to delete another Expense? (y/n)\t'));
                    } while (deleteAnother.toLowerCase() === 'y');

                    console.log();
                    break;

                case 5:
                    console.log('\nThank you for trying out the expense tracker, bye!\n')

                    done = true;

                    break;
            }

        }

    }

}


async function main() {
    await runTracker();

    rl.close();
}

main();